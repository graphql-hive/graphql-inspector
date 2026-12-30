import { buildSchema } from 'graphql';
import { simplifyChanges } from '../../../src/diff/rules/index.js';
import { diffSchema } from '../../../src/diff/schema.js';
import { ChangeType, CriticalityLevel, diff } from '../../../src/index.js';
import { findFirstChangeByPath } from '../../../utils/testing.js';

describe('simplifyChanges rule', () => {
  test('added field on new object', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
      type Foo {
        a(b: String): String! @deprecated(reason: "As a test")
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);

    const added = findFirstChangeByPath(changes, 'Foo.a');
    expect(added).toBe(undefined);
  });

  test('removed field on a removed object', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
      type Foo {
        a(b: String): String! @deprecated(reason: "As a test")
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);

    const removed = findFirstChangeByPath(changes, 'Foo.a');
    expect(removed).toBe(undefined);
  });

  test('added field on new interface', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
      interface Foo {
        a(b: String): String! @deprecated(reason: "As a test")
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);

    const added = findFirstChangeByPath(changes, 'Foo.a');
    expect(added).toBe(undefined);
  });

  test('added value on new enum', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
      """
      Here is a new enum named B
      """
      enum B {
        """
        It has newly added values
        """
        C @deprecated(reason: "With deprecations")
        D
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);

    expect(changes).toHaveLength(1);
    expect(changes[0]).toMatchObject({
      criticality: {
        level: CriticalityLevel.NonBreaking,
      },
      message: "Type 'B' was added",
      meta: {
        addedTypeKind: 'EnumTypeDefinition',
        addedTypeName: 'B',
      },
      path: 'B',
      type: ChangeType.TypeAdded,
    });
  });

  test('removed value on removed enum', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
      """
      Here is a new enum named B
      """
      enum B {
        """
        It has newly added values
        """
        C @deprecated(reason: "With deprecations")
        D
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);
    expect(changes[0]).toMatchObject({
      criticality: {
        level: CriticalityLevel.Breaking,
      },
      message: "Type 'B' was removed",
      meta: {
        removedTypeName: 'B',
      },
      path: 'B',
      type: ChangeType.TypeRemoved,
    });
  });

  test('added argument / directive / deprecation / reason on new field', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
      type Foo {
        a: String!
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
      type Foo {
        a: String!
        b(b: String): String! @deprecated(reason: "As a test")
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);

    const added = findFirstChangeByPath(changes, 'Foo.b');
    expect(added.type).toBe(ChangeType.FieldAdded);
    expect(added.meta).toEqual({
      addedFieldName: 'b',
      addedFieldReturnType: 'String!',
      typeName: 'Foo',
      typeType: 'object type',
    });
  });

  test('added type / directive / directive argument on new union', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
      directive @special(reason: String) on UNION

      type Foo {
        a: String!
      }

      union FooUnion @special(reason: "As a test") = Foo
    `);

    const changes = await diff(a, b, [simplifyChanges]);

    {
      const added = findFirstChangeByPath(changes, 'FooUnion');
      expect(added?.type).toBe(ChangeType.TypeAdded);
    }

    {
      const added = findFirstChangeByPath(changes, 'Foo');
      expect(added?.type).toBe(ChangeType.TypeAdded);
    }

    {
      const added = findFirstChangeByPath(changes, '@special');
      expect(added?.type).toBe(ChangeType.DirectiveAdded);
    }

    expect(changes).toHaveLength(3);
  });

  test('added argument / location / description on new directive', async () => {
    const a = buildSchema(/* GraphQL */ `
      scalar A
    `);
    const b = buildSchema(/* GraphQL */ `
      scalar A
      directive @special(reason: String) on UNION | FIELD_DEFINITION
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);

    const added = findFirstChangeByPath(changes, '@special');
    expect(added.type).toBe(ChangeType.DirectiveAdded);
  });

  test('deprecation added', async () => {
    const a = buildSchema(/* GraphQL */ `
      type Foo {
        bar: String
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      type Foo {
        bar: String @deprecated(reason: "Because")
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);
    const change = findFirstChangeByPath(changes, 'Foo.bar.@deprecated');

    expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
    expect(change.type).toEqual('FIELD_DEPRECATION_ADDED');
    expect(change.message).toEqual("Field 'Foo.bar' is deprecated");
  });

  test('deprecation changed', async () => {
    const a = buildSchema(/* GraphQL */ `
      type Foo {
        bar: String @deprecated(reason: "Before")
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      type Foo {
        bar: String @deprecated(reason: "After")
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);
    const change = findFirstChangeByPath(changes, 'Foo.bar.@deprecated');

    expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
    expect(change.type).toEqual('FIELD_DEPRECATION_REASON_CHANGED');
    expect(change.message).toEqual(
      "Deprecation reason on field 'Foo.bar' has changed from 'Before' to 'After'",
    );
  });

  test('deprecation removed', async () => {
    const a = buildSchema(/* GraphQL */ `
      type Foo {
        bar: String @deprecated(reason: "Because")
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      type Foo {
        bar: String
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes).toHaveLength(1);
    const change = findFirstChangeByPath(changes, 'Foo.bar.@deprecated');

    expect(change.criticality.level).toEqual(CriticalityLevel.NonBreaking);
    expect(change.type).toEqual('FIELD_DEPRECATION_REMOVED');
    expect(change.message).toEqual("Field 'Foo.bar' is no longer deprecated");
  });

  describe('argument and input field deprecations replace their directive usage changes', () => {
    const cases = [
      ['added', 'String', 'String @deprecated(reason: "After")', 'DEPRECATION_ADDED'],
      ['removed', 'String @deprecated(reason: "Before")', 'String', 'DEPRECATION_REMOVED'],
      [
        'reason added',
        'String @deprecated',
        'String @deprecated(reason: "After")',
        'DEPRECATION_REASON_ADDED',
      ],
      [
        'reason changed',
        'String @deprecated(reason: "Before")',
        'String @deprecated(reason: "After")',
        'DEPRECATION_REASON_CHANGED',
      ],
      [
        'reason removed',
        'String @deprecated(reason: "Before")',
        'String @deprecated',
        'DEPRECATION_REASON_REMOVED',
      ],
    ] as const;

    test.each(cases)('argument deprecation %s', async (_title, before, after, type) => {
      const a = buildSchema(`type Query { f(a: ${before}): String }`);
      const b = buildSchema(`type Query { f(a: ${after}): String }`);

      const changes = await diff(a, b, [simplifyChanges]);

      expect(changes.map(change => [change.type, change.path])).toEqual([
        [`FIELD_ARGUMENT_${type}`, 'Query.f.a.@deprecated'],
      ]);
    });

    test.each(cases)('input field deprecation %s', async (_title, before, after, type) => {
      const a = buildSchema(`input Foo { a: ${before} }`);
      const b = buildSchema(`input Foo { a: ${after} }`);

      const changes = await diff(a, b, [simplifyChanges]);

      expect(changes.map(change => [change.type, change.path])).toEqual([
        [`INPUT_FIELD_${type}`, 'Foo.a.@deprecated'],
      ]);
    });
  });

  test('same node contains multiple changes', async () => {
    const a = buildSchema(/* GraphQL */ `
      type Query {
        users: [User!]
      }

      enum UserRole {
        ADMIN
        EDITOR
      }

      type User {
        id: ID!
        name: String!
        email: String!
        role: UserRole
      }
    `);

    const b = buildSchema(/* GraphQL */ `
      type Query {
        users: [User!]
      }

      enum UserRole {
        ADMIN
        EDITOR
        VIEWER
      }

      type User {
        id: ID!
        name: String!
        address: String
        role: UserRole!
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    // `User` has 3 fields that change
    expect(changes).toHaveLength(4);
    expect(changes).toMatchInlineSnapshot(`
      [
        {
          "criticality": {
            "level": "DANGEROUS",
            "reason": "Adding an enum value may break existing clients that were not programming defensively against an added case when querying an enum.",
          },
          "message": "Enum value 'UserRole.VIEWER' was added",
          "meta": {
            "addedDirectiveDescription": null,
            "addedEnumValueName": "VIEWER",
            "addedToNewType": false,
            "enumName": "UserRole",
          },
          "path": "UserRole.VIEWER",
          "type": "ENUM_VALUE_ADDED",
        },
        {
          "criticality": {
            "level": "BREAKING",
            "reason": "Removing a field is a breaking change. It is preferable to deprecate the field before removing it. This applies to removed union fields as well, since removal breaks client operations that contain fragments that reference the removed type through direct (... on RemovedType) or indirect means such as __typename in the consumers.",
          },
          "message": "Object field 'User.email' was removed",
          "meta": {
            "isRemovedFieldDeprecated": false,
            "removedFieldName": "email",
            "typeName": "User",
            "typeType": "object type",
          },
          "path": "User.email",
          "type": "FIELD_REMOVED",
        },
        {
          "criticality": {
            "level": "NON_BREAKING",
          },
          "message": "Object field 'User.address' was added",
          "meta": {
            "addedFieldName": "address",
            "addedFieldReturnType": "String",
            "typeName": "User",
            "typeType": "object type",
          },
          "path": "User.address",
          "type": "FIELD_ADDED",
        },
        {
          "criticality": {
            "level": "NON_BREAKING",
          },
          "message": "Field 'User.role' changed type from 'UserRole' to 'UserRole!'",
          "meta": {
            "fieldName": "role",
            "isSafeFieldTypeChange": true,
            "newFieldType": "UserRole!",
            "oldFieldType": "UserRole",
            "typeName": "User",
          },
          "path": "User.role",
          "type": "FIELD_TYPE_CHANGED",
        },
      ]
    `);
  });
  test('argument added to an existing field whose description was added', async () => {
    const a = buildSchema(/* GraphQL */ `
      type Query {
        foo: String
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      type Query {
        "Describes foo"
        foo(a: String!): String
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes.map(change => change.type)).toEqual([
      ChangeType.FieldDescriptionAdded,
      ChangeType.FieldArgumentAdded,
    ]);
  });

  test('type changed on an existing field whose description was added', async () => {
    const a = buildSchema(/* GraphQL */ `
      type Query {
        foo: String
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      type Query {
        "Describes foo"
        foo: Int
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes.map(change => change.type)).toEqual([
      ChangeType.FieldDescriptionAdded,
      ChangeType.FieldTypeChanged,
    ]);
  });

  test('type changed on an existing input field whose description was added', async () => {
    const a = buildSchema(/* GraphQL */ `
      input Filter {
        name: String
      }
      type Query {
        search(filter: Filter): String
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      input Filter {
        "Describes name"
        name: Int
      }
      type Query {
        search(filter: Filter): String
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes.map(change => change.type)).toEqual([
      ChangeType.InputFieldDescriptionAdded,
      ChangeType.InputFieldTypeChanged,
    ]);
  });

  test('fields changed on an existing type that gained an interface', async () => {
    const a = buildSchema(/* GraphQL */ `
      interface Node {
        id: ID
      }
      type Query {
        foo: String
        bar: String
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      interface Node {
        id: ID
      }
      type Query implements Node {
        id: ID
        foo: String
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes.map(change => change.type)).toEqual([
      ChangeType.ObjectTypeInterfaceAdded,
      ChangeType.FieldRemoved,
      ChangeType.FieldAdded,
    ]);
  });

  test('location removed from an existing directive that gained a location', async () => {
    const a = buildSchema(/* GraphQL */ `
      directive @special on FIELD_DEFINITION
      type Query {
        foo: String
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      directive @special on OBJECT
      type Query {
        foo: String
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes.map(change => change.type)).toEqual([
      ChangeType.DirectiveLocationAdded,
      ChangeType.DirectiveLocationRemoved,
    ]);
  });
  test('type changed on an existing directive argument when another argument was added', async () => {
    const a = buildSchema(/* GraphQL */ `
      directive @special(a: Int) on FIELD_DEFINITION
      type Query {
        foo: String
      }
    `);
    const b = buildSchema(/* GraphQL */ `
      directive @special(a: String, b: Int) on FIELD_DEFINITION
      type Query {
        foo: String
      }
    `);

    const changes = await diff(a, b, [simplifyChanges]);
    expect(changes.map(change => change.type)).toEqual([
      ChangeType.DirectiveArgumentAdded,
      ChangeType.DirectiveArgumentTypeChanged,
    ]);
  });

  describe('skipping nested additions', () => {
    const rich = /* GraphQL */ `
      schema @link(url: "x") {
        query: Query
      }
      directive @link(url: String) on SCHEMA
      directive @tag(
        name: String! = "a" @deprecated(reason: "r")
      ) repeatable on FIELD_DEFINITION | OBJECT | INPUT_FIELD_DEFINITION | ARGUMENT_DEFINITION | ENUM_VALUE | ENUM | UNION | SCALAR | INTERFACE | INPUT_OBJECT
      "d"
      interface I @tag(name: "i") {
        "fd"
        id: ID! @tag(name: "x") @deprecated(reason: "y")
      }
      interface J implements I {
        id: ID!
      }
      "q"
      type Query implements I & J @tag(name: "q") {
        id: ID!
        "fd"
        f("ad" a: Int = 1 @tag(name: "a") @deprecated(reason: "z"), b: In): U
          @tag(name: "f")
          @deprecated(reason: "old")
      }
      union U @tag(name: "u") = Query
      "in"
      input In @tag(name: "in") {
        "x"
        x: Int = 2 @tag(name: "x") @deprecated(reason: "d")
        e: E = A
      }
      enum E @tag(name: "e") {
        "a"
        A @tag(name: "a") @deprecated(reason: "b")
        B
      }
      scalar S @tag(name: "s") @specifiedBy(url: "u")
    `;

    const cases: Array<[string, string | null, string]> = [
      ['from null', null, rich],
      ['from a minimal schema', 'type Query { _: Int }', rich],
      [
        'from a partially overlapping schema',
        /* GraphQL */ `
          directive @tag(name: String!) repeatable on FIELD_DEFINITION | OBJECT
          type Query {
            id: ID! @tag(name: "old")
          }
          enum E {
            A
          }
        `,
        rich,
      ],
      ['to a minimal schema', rich, 'type Query { _: Int }'],
    ];

    test.each(cases)('produces the same result as filtering afterwards (%s)', async (_, a, b) => {
      const oldSchema = a === null ? null : buildSchema(a);
      const newSchema = buildSchema(b);

      const expected = await simplifyChanges({
        changes: diffSchema(oldSchema, newSchema),
        oldSchema,
        newSchema,
        config: undefined,
      });
      const actual = await diff(oldSchema, newSchema, [simplifyChanges]);

      expect(actual).toEqual(expected);
    });

    test('rules running before simplifyChanges do not see changes nested under an addition', async () => {
      const a = buildSchema(/* GraphQL */ `
        type Query {
          a: String
        }
      `);
      const b = buildSchema(/* GraphQL */ `
        type Query {
          a: String
        }
        type Foo {
          a(b: String): String
        }
      `);

      let seen: string[] = [];
      await diff(a, b, [
        ({ changes }) => {
          seen = changes.map(c => `${c.type} ${c.path}`);
          return changes;
        },
        simplifyChanges,
      ]);

      expect(seen).toEqual([`${ChangeType.TypeAdded} Foo`]);
    });
  });
});
