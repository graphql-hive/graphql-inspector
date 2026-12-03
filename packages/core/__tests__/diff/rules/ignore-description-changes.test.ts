import { buildSchema } from 'graphql';
import { ignoreDescriptionChanges } from '../../../src/diff/rules/index.js';
import { Change, ChangeType, diff } from '../../../src/index.js';

describe('ignoreDescriptionChanges rule', () => {
  const withoutDescription = buildSchema(/* GraphQL */ `
    type Query {
      a: String
    }

    enum E {
      A
    }
  `);
  const withDescription = buildSchema(/* GraphQL */ `
    """
    Query
    """
    type Query {
      a: String
    }

    """
    E
    """
    enum E {
      A
    }
  `);

  test('type description added', async () => {
    const changes = await diff(withoutDescription, withDescription, [ignoreDescriptionChanges]);

    expect(changes).toHaveLength(0);
  });

  test('type description removed', async () => {
    const changes = await diff(withDescription, withoutDescription, [ignoreDescriptionChanges]);

    expect(changes).toHaveLength(0);
  });

  test('type description changed', async () => {
    const changed = buildSchema(/* GraphQL */ `
      """
      Query (changed)
      """
      type Query {
        a: String
      }

      """
      E (changed)
      """
      enum E {
        A
      }
    `);

    const changes = await diff(withDescription, changed, [ignoreDescriptionChanges]);

    expect(changes).toHaveLength(0);
  });

  test('description of a newly added type', async () => {
    const b = buildSchema(/* GraphQL */ `
      type Query {
        a: String
      }

      enum E {
        A
      }

      """
      Foo
      """
      type Foo {
        "a"
        a: String
      }
    `);

    const changes = await diff(withoutDescription, b, [ignoreDescriptionChanges]);

    expect(changes.map(change => change.type)).toEqual([
      ChangeType.TypeAdded,
      ChangeType.FieldAdded,
    ]);
  });

  test('keeps changes that are not about descriptions', async () => {
    const b = buildSchema(/* GraphQL */ `
      """
      Query
      """
      type Query {
        a: String
        b: String
      }

      enum E {
        A
      }
    `);

    const changes = await diff(withoutDescription, b, [ignoreDescriptionChanges]);

    expect(changes.map(change => change.type)).toEqual([ChangeType.FieldAdded]);
  });

  test('filters every description change type', async () => {
    const changes = Object.values(ChangeType).map(type => ({ type }) as Change);

    const kept = await ignoreDescriptionChanges({
      changes,
      oldSchema: null,
      newSchema: null,
      config: undefined,
    });

    expect(kept.map(change => change.type).filter(type => type.includes('_DESCRIPTION_'))).toEqual(
      [],
    );
    expect(kept).toHaveLength(changes.filter(c => !c.type.includes('_DESCRIPTION_')).length);
  });
});
