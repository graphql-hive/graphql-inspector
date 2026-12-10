import { buildSchema } from 'graphql';
import { CriticalityLevel, diff, DiffRule } from '../../src/index.js';
import { findChangesByPath, findFirstChangeByPath } from '../../utils/testing.js';

describe('object', () => {
  test('added', async () => {
    const a = buildSchema(/* GraphQL */ `
      type A {
        a: String!
      }

      type Foo {
        a: String!
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      type A {
        a: String!
      }

      type B {
        a: String!
      }

      type Mutation {
        noop: String
      }

      type Foo {
        a: String!
      }
    `);

    const changes = await diff(a, b);
    expect(changes).toHaveLength(5);

    const change = findFirstChangeByPath(changes, 'B');
    const mutation = findFirstChangeByPath(changes, 'Mutation');

    expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
    expect(mutation.criticality.level).toEqual(CriticalityLevel.NonBreaking);
    expect(change.meta).toMatchObject({
      addedTypeKind: 'ObjectTypeDefinition',
      addedTypeName: 'B',
    });
  });

  describe('interfaces', () => {
    test('added', async () => {
      const a = buildSchema(/* GraphQL */ `
        interface A {
          a: String!
        }

        interface B {
          b: String!
        }

        type Foo implements A & B {
          a: String!
          b: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        interface A {
          a: String!
        }

        interface B {
          b: String!
        }

        interface C implements B {
          b: String!
          c: String!
        }

        type Foo implements A & B & C {
          a: String!
          b: String!
          c: String!
        }
      `);

      const changes = await diff(a, b);

      {
        const change = findFirstChangeByPath(changes, 'Foo');
        expect(change.criticality.level).toEqual(CriticalityLevel.Dangerous);
        expect(change.type).toEqual('OBJECT_TYPE_INTERFACE_ADDED');
        expect(change.message).toEqual("'Foo' object implements 'C' interface");
        expect(change.meta).toMatchObject({
          addedInterfaceName: 'C',
          objectTypeName: 'Foo',
        });
      }

      const cChanges = findChangesByPath(changes, 'C');
      expect(cChanges).toHaveLength(2);
      {
        const change = cChanges[0];
        expect(change.type).toEqual('TYPE_ADDED');
        expect(change.meta).toMatchObject({
          addedTypeKind: 'InterfaceTypeDefinition',
          addedTypeName: 'C',
        });
      }

      {
        const change = cChanges[1];
        expect(change.type).toEqual('OBJECT_TYPE_INTERFACE_ADDED');
        expect(change.meta).toMatchObject({
          addedInterfaceName: 'B',
          objectTypeName: 'C',
        });
      }

      {
        const change = findFirstChangeByPath(changes, 'C.b');
        expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      }
    });

    test('removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        interface A {
          a: String!
        }

        interface B {
          b: String!
        }

        interface C {
          c: String!
        }

        type Foo implements A & B & C {
          a: String!
          b: String!
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        interface A {
          a: String!
        }

        interface B {
          b: String!
        }

        type Foo implements A & B {
          a: String!
          b: String!
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo');

      expect(change.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.type).toEqual('OBJECT_TYPE_INTERFACE_REMOVED');
      expect(change.message).toEqual("'Foo' object type no longer implements 'C' interface");
    });
  });

  describe('fields', () => {
    test('added', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String!
          c: String!
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.c');

      expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.type).toEqual('FIELD_ADDED');
      expect(change.message).toEqual("Object field 'Foo.c' was added");
    });
    test('removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String!
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String!
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.c');

      expect(change.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.type).toEqual('FIELD_REMOVED');
      expect(change.message).toEqual("Object field 'Foo.c' was removed");
    });

    test('order changed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          b: String!
          a: String!
        }
      `);

      expect(await diff(a, b)).toHaveLength(0);
    });

    test('type changed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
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
      expect(change.a.type).toEqual('FIELD_TYPE_CHANGED');
      expect(change.a.message).toEqual("Field 'Foo.a' changed type from 'String!' to 'Int!'");
      // Nullable to non-nullable
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.type).toEqual('FIELD_TYPE_CHANGED');
      expect(change.b.message).toEqual("Field 'Foo.b' changed type from 'String' to 'String!'");
      // Non-nullable to nullable
      expect(change.c.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.c.type).toEqual('FIELD_TYPE_CHANGED');
      expect(change.c.message).toEqual("Field 'Foo.c' changed type from 'String!' to 'String'");
    });

    test('description changed / added / removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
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
        type Foo {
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
      expect(change.a.type).toEqual('FIELD_DESCRIPTION_CHANGED');
      expect(change.a.message).toEqual("Field 'Foo.a' description changed from 'OLD' to 'NEW'");
      // Removed
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.type).toEqual('FIELD_DESCRIPTION_REMOVED');
      expect(change.b.message).toEqual("Description was removed from field 'Foo.b'");
      // Added
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.type).toEqual('FIELD_DESCRIPTION_ADDED');
      expect(change.c.message).toEqual("Field 'Foo.c' has description 'CCC'");
    });

    test('deprecation reason changed / added / removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          a: String! @deprecated(reason: "OLD")
          b: String! @deprecated(reason: "BBB")
          c: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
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

      // Changed
      expect(change.a.type).toEqual('FIELD_DEPRECATION_REASON_CHANGED');
      expect(change.a.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.a.message).toEqual(
        "Deprecation reason on field 'Foo.a' has changed from 'OLD' to 'NEW'",
      );
      // Removed
      expect(change.b.type).toEqual('FIELD_DEPRECATION_REMOVED');
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.message).toEqual("Field 'Foo.b' is no longer deprecated");
      // Added
      expect(change.c.type).toEqual('FIELD_DEPRECATION_ADDED');
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.message).toEqual("Field 'Foo.c' is deprecated");
    });

    test('deprecation added / removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          a: String! @deprecated
          b: String!
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String! @deprecated
        }
      `);

      const changes = await diff(a, b);
      const change = {
        a: findFirstChangeByPath(changes, 'Foo.a.@deprecated'),
        b: findFirstChangeByPath(changes, 'Foo.b.@deprecated'),
      };

      // Changed
      expect(change.a.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.a.type).toEqual('FIELD_DEPRECATION_REMOVED');
      expect(change.a.message).toEqual("Field 'Foo.a' is no longer deprecated");
      // Removed
      expect(change.b.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.b.type).toEqual('FIELD_DEPRECATION_ADDED');
      expect(change.b.message).toEqual("Field 'Foo.b' is deprecated");
    });

    test('removal of a deprecated field', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
          b: String! @deprecated
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          a: String!
        }
      `);

      const change = findFirstChangeByPath(await diff(a, b), 'Foo.b');

      expect(change.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.type).toEqual('FIELD_REMOVED');
      expect(change.message).toEqual("Object field 'Foo.b' (deprecated) was removed");

      // suppressRemovalOfDeprecatedField rule should make it only Dangerous

      const changeWithRule = findFirstChangeByPath(
        await diff(a, b, [DiffRule.suppressRemovalOfDeprecatedField]),
        'Foo.b',
      );

      expect(changeWithRule.criticality.level).toEqual(CriticalityLevel.Dangerous);
      expect(changeWithRule.type).toEqual('FIELD_REMOVED');
      expect(changeWithRule.message).toEqual("Object field 'Foo.b' (deprecated) was removed");
    });
  });

  describe('arguments', () => {
    test('type changed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          foo(a: String, b: String, c: String!, d: String = "old", e: String = "same"): String
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          foo(a: Int, b: String!, c: String, d: String! = "new", e: String! = "same"): String
        }
      `);

      const changes = await diff(a, b);
      const change = {
        a: findFirstChangeByPath(changes, 'Foo.foo.a'),
        b: findFirstChangeByPath(changes, 'Foo.foo.b'),
        c: findFirstChangeByPath(changes, 'Foo.foo.c'),
        d: findChangesByPath(changes, 'Foo.foo.d').find(
          change => change.type === 'FIELD_ARGUMENT_TYPE_CHANGED',
        ),
        e: findChangesByPath(changes, 'Foo.foo.e'),
      };

      // Whole new type
      expect(change.a.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.a.type).toEqual('FIELD_ARGUMENT_TYPE_CHANGED');
      expect(change.a.message).toEqual(
        "Argument 'Foo.foo(a:)' changed type from 'String' to 'Int'",
      );
      // Nullable to non-nullable
      expect(change.b.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.b.type).toEqual('FIELD_ARGUMENT_TYPE_CHANGED');
      expect(change.b.message).toEqual(
        "Argument 'Foo.foo(b:)' changed type from 'String' to 'String!'",
      );
      expect(change.b.meta).not.toHaveProperty('newDefaultValue');
      // Nullable to non-nullable, with default values
      expect(change.d?.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.d?.meta).toMatchObject({ newDefaultValue: '"new"' });
      // Nullable to non-nullable, default value unchanged: the type change is the only change
      expect(change.e.map(c => c.type)).toEqual(['FIELD_ARGUMENT_TYPE_CHANGED']);
      expect(change.e[0].criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.e[0].meta).toMatchObject({ newDefaultValue: '"same"' });
      // Non-nullable to nullable
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.type).toEqual('FIELD_ARGUMENT_TYPE_CHANGED');
      expect(change.c.message).toEqual(
        "Argument 'Foo.foo(c:)' changed type from 'String!' to 'String'",
      );
    });

    test('added', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          foo(a: String): String
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          foo(a: String, b: String!, c: String): String
        }
      `);

      const changes = await diff(a, b);
      const change = {
        b: findFirstChangeByPath(changes, 'Foo.foo.b'),
        c: findFirstChangeByPath(changes, 'Foo.foo.c'),
      };

      // Added non-nullable
      expect(change.b.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.b.type).toEqual('FIELD_ARGUMENT_ADDED');
      expect(change.b.message).toEqual("Argument 'Foo.foo(b:)' of type 'String!' was added");
      // Added nullable
      expect(change.c.criticality.level).toEqual(CriticalityLevel.NonBreaking);
      expect(change.c.type).toEqual('FIELD_ARGUMENT_ADDED');
      expect(change.c.message).toEqual("Argument 'Foo.foo(c:)' of type 'String' was added");
    });

    test('removed', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Foo {
          foo(a: String, b: String!, c: String): String
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Foo {
          foo(a: String): String
        }
      `);

      const changes = await diff(a, b);
      const change = {
        b: findFirstChangeByPath(changes, 'Foo.foo.b'),
        c: findFirstChangeByPath(changes, 'Foo.foo.c'),
      };

      // Removed non-nullable
      expect(change.b.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.b.type).toEqual('FIELD_ARGUMENT_REMOVED');
      expect(change.b.message).toEqual("Argument 'Foo.foo(b:)' of type 'String!' was removed");
      // Removed nullable
      expect(change.c.criticality.level).toEqual(CriticalityLevel.Breaking);
      expect(change.c.type).toEqual('FIELD_ARGUMENT_REMOVED');
      expect(change.c.message).toEqual("Argument 'Foo.foo(c:)' of type 'String' was removed");
    });
  });

  describe('unchanged field detection', () => {
    const schema = (field: string) =>
      buildSchema(/* GraphQL */ `
        directive @meta(value: String) repeatable on FIELD_DEFINITION | ARGUMENT_DEFINITION
        type Query {
          ${field}
        }
      `);

    const base = '"desc" f(\n"arg desc" a: Int = 1 @meta(value: "x")): String @meta(value: "y")';

    test('identical fields report no change', async () => {
      expect(await diff(schema(base), schema(base))).toEqual([]);
    });

    test.each([
      [
        'field description',
        '"other" f(\n"arg desc" a: Int = 1 @meta(value: "x")): String @meta(value: "y")',
        'FIELD_DESCRIPTION_CHANGED',
      ],
      [
        'field deprecation',
        '"desc" f(\n"arg desc" a: Int = 1 @meta(value: "x")): String @meta(value: "y") @deprecated',
        'FIELD_DEPRECATION_ADDED',
      ],
      [
        'field type',
        '"desc" f(\n"arg desc" a: Int = 1 @meta(value: "x")): Int @meta(value: "y")',
        'FIELD_TYPE_CHANGED',
      ],
      [
        'field directive argument',
        '"desc" f(\n"arg desc" a: Int = 1 @meta(value: "x")): String @meta(value: "z")',
        'DIRECTIVE_USAGE_ARGUMENT_ADDED',
      ],
      [
        'field directive added',
        '"desc" f(\n"arg desc" a: Int = 1 @meta(value: "x")): String @meta(value: "y") @meta',
        'DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED',
      ],
      [
        'argument description',
        '"desc" f(\n"other" a: Int = 1 @meta(value: "x")): String @meta(value: "y")',
        'FIELD_ARGUMENT_DESCRIPTION_CHANGED',
      ],
      [
        'argument type',
        '"desc" f(\n"arg desc" a: Float = 1 @meta(value: "x")): String @meta(value: "y")',
        'FIELD_ARGUMENT_TYPE_CHANGED',
      ],
      [
        'argument default',
        '"desc" f(\n"arg desc" a: Int = 2 @meta(value: "x")): String @meta(value: "y")',
        'FIELD_ARGUMENT_DEFAULT_CHANGED',
      ],
      [
        'argument directive',
        '"desc" f(\n"arg desc" a: Int = 1 @meta(value: "z")): String @meta(value: "y")',
        'DIRECTIVE_USAGE_ARGUMENT_ADDED',
      ],
      [
        'argument added',
        '"desc" f(\n"arg desc" a: Int = 1 @meta(value: "x"), b: Int): String @meta(value: "y")',
        'FIELD_ARGUMENT_ADDED',
      ],
      [
        'argument renamed',
        '"desc" f(\n"arg desc" b: Int = 1 @meta(value: "x")): String @meta(value: "y")',
        'FIELD_ARGUMENT_ADDED',
      ],
    ])('detects a changed %s', async (_, changed, expectedType) => {
      const changes = await diff(schema(base), schema(changed));
      expect(changes.map(c => c.type)).toContain(expectedType);
    });

    test('reordered arguments report no change', async () => {
      expect(
        await diff(schema('f(a: Int, b: String): String'), schema('f(b: String, a: Int): String')),
      ).toEqual([]);
    });
  });
});
