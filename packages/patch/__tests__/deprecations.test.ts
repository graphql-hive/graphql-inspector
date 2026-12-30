import {
  buildClientSchema,
  buildSchema,
  introspectionFromSchema,
  lexicographicSortSchema,
  printSchema,
} from 'graphql';
import { diff, DiffRule } from '@graphql-inspector/core';
import { errors, patchSchema } from '../src/index.js';
import {
  expectDiffAndPatchToMatch,
  expectDiffAndPatchToPass,
  expectDiffAndPatchToThrow,
} from './utils.js';

const inputValues = [
  ['field argument', (type: string) => `type Query { f(a: ${type}): String }`],
  ['input field', (type: string) => `type Query { f(foo: Foo): String } input Foo { a: ${type} }`],
] as const;

const cases = [
  ['deprecation added', 'String', 'String @deprecated'],
  ['deprecation added: with reason', 'String', 'String @deprecated(reason: "Use b")'],
  ['deprecation removed', 'String @deprecated(reason: "Use b")', 'String'],
  ['deprecation reason added', 'String @deprecated', 'String @deprecated(reason: "Use b")'],
  [
    'deprecation reason changed',
    'String @deprecated(reason: "Use b")',
    'String @deprecated(reason: "Use c")',
  ],
  ['deprecation reason removed', 'String @deprecated(reason: "Use b")', 'String @deprecated'],
] as const;

/** A schema built from introspection has no AST, so its diff has no directive usage changes. */
function buildSchemaWithoutAst(sdl: string) {
  return buildClientSchema(
    introspectionFromSchema(buildSchema(sdl), { inputValueDeprecation: true }),
  );
}

describe.each(inputValues)('%s deprecations', (_inputValue, sdl) => {
  describe.each(cases)('%s', (_title, before, after) => {
    // The deprecation change is followed by the directive usage changes for the same edit.
    test('patches the diff of two SDL schemas', async () => {
      await expectDiffAndPatchToMatch(sdl(before), sdl(after));
    });

    // The deprecation change is the only change.
    test('patches a diff simplified by simplifyChanges', async () => {
      await expectDiffAndPatchToMatch(sdl(before), sdl(after), [DiffRule.simplifyChanges]);
    });

    test('patches the diff of two schemas without an AST', async () => {
      const schemaA = buildSchemaWithoutAst(sdl(before));
      const schemaB = buildSchemaWithoutAst(sdl(after));

      const changes = await diff(schemaA, schemaB);
      const patched = patchSchema(schemaA, changes, { onError: errors.strictErrorHandler });

      expect(printSchema(lexicographicSortSchema(patched))).toBe(
        printSchema(lexicographicSortSchema(schemaB)),
      );
    });
  });

  test('deprecation added: passes if already deprecated', async () => {
    const before = sdl('String');
    const after = sdl('String @deprecated(reason: "Use b")');
    await expectDiffAndPatchToPass(before, after, after);
  });

  test('deprecation removed: passes if not deprecated', async () => {
    const before = sdl('String @deprecated(reason: "Use b")');
    const after = sdl('String');
    await expectDiffAndPatchToPass(before, after, after);
  });

  test('deprecation reason changed: throws if not deprecated', async () => {
    const before = sdl('String @deprecated(reason: "Use b")');
    const after = sdl('String @deprecated(reason: "Use c")');
    await expectDiffAndPatchToThrow(before, after, sdl('String'));
  });

  test('deprecation reason changed: throws if the existing reason is different', async () => {
    const before = sdl('String @deprecated(reason: "Use b")');
    const after = sdl('String @deprecated(reason: "Use c")');
    await expectDiffAndPatchToThrow(before, after, sdl('String @deprecated(reason: "Use z")'));
  });
});
