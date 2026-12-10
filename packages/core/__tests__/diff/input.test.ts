import { buildSchema, GraphQLInputObjectType } from 'graphql';
import { CriticalityLevel, diff, DiffRule } from '../../src/index.js';
import { findChangesByPath, findFirstChangeByPath } from '../../utils/testing.js';

describe('input', () => {
  describe('fields', () => {
    test('deprecation reason changed / added / removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String! @deprecated(reason: "OLD")
          b: String! @deprecated(reason: "BBB")
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String! @deprecated(reason: "NEW")
          b: String!
          c: String! @deprecated(reason: "CCC")
        }
      `);

      const changes = await diff(a, b);
      const change = {
        a: findFirstChangeByPath(changes, 'Foo.a.@deprecated'),
        b: findFirstChangeByPath(changes, 'Foo.b.@deprecated'),
        c: findFirstChangeByPath(changes, 'Foo.c.@deprecated'),
      };

      expect(change.a.type).toEqual('INPUT_FIELD_DEPRECATION_REASON_CHANGED');
      expect(change.a.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.a.message).toEqual(
        "Deprecation reason on input field 'Foo.a' has changed from 'OLD' to 'NEW'",
      );
      expect(change.b.type).toEqual('INPUT_FIELD_DEPRECATION_REMOVED');
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.message).toEqual("Input field 'Foo.b' is no longer deprecated");
      expect(change.c.type).toEqual('INPUT_FIELD_DEPRECATION_ADDED');
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.message).toEqual("Input field 'Foo.c' is deprecated");
    });

    test('deprecation added / removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String! @deprecated
          b: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String! @deprecated
        }
      `);

      const changes = await diff(a, b);
      const change = {
        a: findFirstChangeByPath(changes, 'Foo.a.@deprecated'),
        b: findFirstChangeByPath(changes, 'Foo.b.@deprecated'),
      };

      expect(change.a.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.a.type).toEqual('INPUT_FIELD_DEPRECATION_REMOVED');
      expect(change.a.message).toEqual("Input field 'Foo.a' is no longer deprecated");
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.type).toEqual('INPUT_FIELD_DEPRECATION_ADDED');
      expect(change.b.message).toEqual("Input field 'Foo.b' is deprecated");
    });

    test('deprecation added w/reason', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String! @deprecated(reason: "Use b instead.")
        }
      `);

      const changes = await diff(a, b);

      expect(findChangesByPath(changes, 'Foo.a.@deprecated')).toHaveLength(2);
      const change = findFirstChangeByPath(changes, 'Foo.a.@deprecated');

      expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.type).toEqual('INPUT_FIELD_DEPRECATION_ADDED');
      expect(change.message).toEqual("Input field 'Foo.a' is deprecated");
      expect(change.meta).toMatchObject({
        deprecationReason: 'Use b instead.',
        inputFieldName: 'a',
        inputName: 'Foo',
      });
    });

    test('deprecation reason added to / removed from a deprecated field', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String @deprecated
          b: String @deprecated(reason: "BBB")
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String @deprecated(reason: "AAA")
          b: String @deprecated
        }
      `);

      const changes = await diff(a, b);
      const change = {
        a: findFirstChangeByPath(changes, 'Foo.a.@deprecated'),
        b: findFirstChangeByPath(changes, 'Foo.b.@deprecated'),
      };

      expect(change.a.type).toEqual('INPUT_FIELD_DEPRECATION_REASON_ADDED');
      expect(change.a.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.a.message).toEqual("Input field 'Foo.a' has deprecation reason 'AAA'");
      expect(change.b.type).toEqual('INPUT_FIELD_DEPRECATION_REASON_REMOVED');
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.message).toEqual("Deprecation reason was removed from input field 'Foo.b'");
    });

    test('added', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String!
          c: String!
          d: String
        }
      `);

      const change = {
        c: findFirstChangeByPath(await diff(a, b), 'Foo.c'),
        d: findFirstChangeByPath(await diff(a, b), 'Foo.d'),
      };

      // Non-nullable
      expect(change.c.type).toEqual('INPUT_FIELD_ADDED');
      expect(change.c.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.c.message).toEqual("Input field 'Foo.c' of type 'String!' was added");
      // Nullable
      expect(change.d.type).toEqual('INPUT_FIELD_ADDED');
      expect(change.d.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.d.message).toEqual("Input field 'Foo.d' of type 'String' was added");
    });

    test('added with a default value', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String! = "B"
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.b');
      expect(change.criticality.level).toEqual(CriticalityLevel.Dangerous);
      expect(change.type).toEqual('INPUT_FIELD_ADDED');
      expect(change.meta).toMatchObject({
        addedFieldDefault: '"B"',
        addedInputFieldName: 'b',
        addedInputFieldType: 'String!',
        addedToNewType: false,
        inputName: 'Foo',
        isAddedInputFieldTypeNullable: false,
      });
      expect(change.message).toEqual(
        `Input field 'Foo.b' of type 'String!' with default value '"B"' was added`,
      );
    });

    test('detects a changed programmatic default value', async () => {
      const a = buildSchema('input Foo { value: Int } type Query { field(input: Foo): String }');
      const b = buildSchema('input Foo { value: Int } type Query { field(input: Foo): String }');
      (a.getType('Foo') as GraphQLInputObjectType).getFields().value.default = { value: 1 };
      (b.getType('Foo') as GraphQLInputObjectType).getFields().value.default = { value: 2 };

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.value');

      expect(change.type).toEqual('INPUT_FIELD_DEFAULT_VALUE_CHANGED');
      expect(change.meta.oldDefaultValue).toBe('1');
      expect(change.meta.newDefaultValue).toBe('2');
    });

    test('added to an added input', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Query {
          _: String
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Query {
          _: String
        }

        input Foo {
          a: String!
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.a');

      expect(change.type).toEqual('INPUT_FIELD_ADDED');
      expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.message).toEqual("Input field 'Foo.a' of type 'String!' was added");
    });

    test('removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String!
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String!
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.c');

      expect(change.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.type).toEqual('INPUT_FIELD_REMOVED');
      expect(change.message).toEqual("Input field 'Foo.c' was removed");
    });

    test('order changed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          b: String!
          a: String!
        }
      `);

      expect(await diff(a, b)).toHaveLength(0);
    });

    test('type changed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: Int!
          b: String!
          c: String
        }
      `);

      const changes = await diff(a, b);
      const change = {
        a: findFirstChangeByPath(changes, 'Foo.a'),
        b: findFirstChangeByPath(changes, 'Foo.b'),
        c: findFirstChangeByPath(changes, 'Foo.c'),
      };

      // Whole new type
      expect(change.a.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.a.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.a.message).toEqual("Input field 'Foo.a' changed type from 'String!' to 'Int!'");
      // Nullable to non-nullable
      expect(change.b.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.b.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.b.message).toEqual(
        "Input field 'Foo.b' changed type from 'String' to 'String!'",
      );
      // Non-nullable to nullable
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.c.message).toEqual(
        "Input field 'Foo.c' changed type from 'String!' to 'String'",
      );
    });

    test('description changed / added / removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          """
          OLD
          """
          a: String!
          """
          BBB
          """
          b: String!
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          """
          NEW
          """
          a: String!
          b: String!
          """
          CCC
          """
          c: String!
        }
      `);

      const changes = await diff(a, b);
      const change = {
        a: findFirstChangeByPath(changes, 'Foo.a'),
        b: findFirstChangeByPath(changes, 'Foo.b'),
        c: findFirstChangeByPath(changes, 'Foo.c'),
      };

      // Changed
      expect(change.a.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.a.type).toEqual('INPUT_FIELD_DESCRIPTION_CHANGED');
      expect(change.a.message).toEqual(
        "Input field 'Foo.a' description changed from 'OLD' to 'NEW'",
      );
      // Removed
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.type).toEqual('INPUT_FIELD_DESCRIPTION_REMOVED');
      expect(change.b.message).toEqual("Description 'BBB' was removed from input field 'Foo.b'");
      // Added
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.type).toEqual('INPUT_FIELD_DESCRIPTION_ADDED');
      expect(change.c.message).toEqual(`Input field 'Foo.c' has description 'CCC'`);
    });

    test('default value added', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String! = "Aaa"
          b: String = "Bbb"
        }
      `);

      const change = {
        a: findFirstChangeByPath(await diff(a, b), 'Foo.a'),
        b: findFirstChangeByPath(await diff(a, b), 'Foo.b'),
      };

      // Non-nullable
      expect(change.a.criticality.level).toEqual(CriticalityLevel.Dangerous);
      expect(change.a.type).toEqual('INPUT_FIELD_DEFAULT_VALUE_CHANGED');
      expect(change.a.message).toEqual(
        `Input field 'Foo.a' default value changed from 'undefined' to '"Aaa"'`,
      );
      // Nullable
      expect(change.b.criticality.level).toEqual(CriticalityLevel.Dangerous);
      expect(change.b.type).toEqual('INPUT_FIELD_DEFAULT_VALUE_CHANGED');
      expect(change.b.message).toEqual(
        `Input field 'Foo.b' default value changed from 'undefined' to '"Bbb"'`,
      );
    });

    test('default value removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String! = "Aaa"
          b: String = "Bbb"
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String
        }
      `);

      const change = {
        a: findFirstChangeByPath(await diff(a, b), 'Foo.a'),
        b: findFirstChangeByPath(await diff(a, b), 'Foo.b'),
      };

      // Non-nullable
      expect(change.a.criticality.level).toEqual(CriticalityLevel.Dangerous);
      expect(change.a.type).toEqual('INPUT_FIELD_DEFAULT_VALUE_CHANGED');
      expect(change.a.message).toEqual(
        `Input field 'Foo.a' default value changed from '"Aaa"' to 'undefined'`,
      );
      // Nullable
      expect(change.b.criticality.level).toEqual(CriticalityLevel.Dangerous);
      expect(change.b.type).toEqual('INPUT_FIELD_DEFAULT_VALUE_CHANGED');
      expect(change.b.message).toEqual(
        `Input field 'Foo.b' default value changed from '"Bbb"' to 'undefined'`,
      );
    });
    test('field removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String!
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: String!
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.c');

      expect(change.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.type).toEqual('INPUT_FIELD_REMOVED');
      expect(change.message).toEqual("Input field 'Foo.c' was removed");
    });

    test('field made optional', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: [String!]!
          c: [String!]!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String
          b: [String!]
          c: [String]!
        }
      `);

      const change = {
        a: findFirstChangeByPath(await diff(a, b), 'Foo.a'),
        b: findFirstChangeByPath(await diff(a, b), 'Foo.b'),
        c: findFirstChangeByPath(await diff(a, b), 'Foo.c'),
      };

      // Scalar
      expect(change.a.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.a.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.a.message).toEqual(
        "Input field 'Foo.a' changed type from 'String!' to 'String'",
      );
      // List
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.b.message).toEqual(
        "Input field 'Foo.b' changed type from '[String!]!' to '[String!]'",
      );
      // List value
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.c.message).toEqual(
        "Input field 'Foo.c' changed type from '[String!]!' to '[String]!'",
      );
    });

    test('field made non-optional', async () => {
      const a = buildSchema(/* GraphQL */ `
        input Foo {
          a: String
          b: [String!]
          c: [String]!
          d: String = "old"
          e: String = "same"
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        input Foo {
          a: String!
          b: [String!]!
          c: [String!]!
          d: String! = "new"
          e: String! = "same"
        }
      `);

      const change = {
        a: findFirstChangeByPath(await diff(a, b), 'Foo.a'),
        b: findFirstChangeByPath(await diff(a, b), 'Foo.b'),
        c: findFirstChangeByPath(await diff(a, b), 'Foo.c'),
        d: findChangesByPath(await diff(a, b), 'Foo.d').find(
          change => change.type === 'INPUT_FIELD_TYPE_CHANGED',
        ),
        e: findChangesByPath(await diff(a, b), 'Foo.e'),
      };

      // Scalar
      expect(change.a.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.a.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.a.message).toEqual(
        "Input field 'Foo.a' changed type from 'String' to 'String!'",
      );
      expect(change.a.meta).not.toHaveProperty('newDefaultValue');
      // Scalar with default values
      expect(change.d?.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.d?.meta).toMatchObject({ newDefaultValue: '"new"' });
      // Scalar, default value unchanged: the type change is the only change
      expect(change.e.map(c => c.type)).toEqual(['INPUT_FIELD_TYPE_CHANGED']);
      expect(change.e[0].criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.e[0].meta).toMatchObject({ newDefaultValue: '"same"' });
      // List
      expect(change.b.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.b.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.b.message).toEqual(
        "Input field 'Foo.b' changed type from '[String!]' to '[String!]!'",
      );
      // List value
      expect(change.c.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.c.type).toEqual('INPUT_FIELD_TYPE_CHANGED');
      expect(change.c.message).toEqual(
        "Input field 'Foo.c' changed type from '[String]!' to '[String!]!'",
      );
    });
  });

  test('removal of a deprecated field', async () => {
    const a = buildSchema(/* GraphQL */ `
      input Foo {
        a: String
        b: String
        c: String @deprecated(reason: "Can be removed, but clients must be updated too")
      }
    `);

    const b = buildSchema(/* GraphQL */ `
      input Foo {
        a: String
        b: String
      }
    `);

    const changes = await diff(a, b);
    const change = findFirstChangeByPath(changes, 'Foo.c');

    expect(changes.length).toEqual(1);
    expect(change.criticality.level).toEqual(CriticalityLevel.Breaking);
    expect(change.message).toEqual(`Input field 'Foo.c' (deprecated) was removed`);

    // suppressRemovalOfDeprecatedField rule should make it only Dangerous

    const changesWithRule = await diff(a, b, [DiffRule.suppressRemovalOfDeprecatedField]);
    const changeWithRule = findFirstChangeByPath(changesWithRule, 'Foo.c');

    expect(changesWithRule.length).toEqual(1);
    expect(changeWithRule.criticality.level).toEqual(CriticalityLevel.Dangerous);
    expect(changeWithRule.message).toEqual("Input field 'Foo.c' (deprecated) was removed");
  });
});
