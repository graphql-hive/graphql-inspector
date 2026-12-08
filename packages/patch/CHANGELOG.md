# @graphql-inspector/patch

## 2.0.0

### Major Changes

- [#3024](https://github.com/graphql-hive/graphql-inspector/pull/3024)
  [`0df276c`](https://github.com/graphql-hive/graphql-inspector/commit/0df276ce544dc20a001aa80809d0735d9e91756a)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - **BREAKING:** Update `@graphql-tools/*`
  dependencies to their latest majors: `@graphql-tools/load@9`, `@graphql-tools/url-loader@10`,
  `@graphql-tools/github-loader@10`, `@graphql-tools/{code,graphql,json}-file-loader@9`,
  `@graphql-tools/git-loader@9` and `@graphql-tools/utils@13`. Update `graphql-yoga` (used by
  `serve`) to v6.

  **BREAKING:** These upstream releases require Node.js `>=22.18.0`, so `engines.node` is now
  `>=22.18.0` for all packages (it previously still stated `>=18.0.0`, although Node.js 20 support
  was already dropped).

## 1.0.0

### Major Changes

- [#2965](https://github.com/graphql-hive/graphql-inspector/pull/2965)
  [`f640d71`](https://github.com/graphql-hive/graphql-inspector/commit/f640d7126c7862b7ceeb88de6c17d8dd9df19397)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Add support for `graphql-js@17`.

  **BREAKING** Drop support for Node.js 20

  **BREAKING** Drop support for GraphQL 14 and 15

## 0.1.3

### Patch Changes

- [#2937](https://github.com/graphql-hive/graphql-inspector/pull/2937)
  [`5a9d276`](https://github.com/graphql-hive/graphql-inspector/commit/5a9d276c6cb90d46d626df68ea00cc8728eb528e)
  Thanks [@jdolle](https://github.com/jdolle)! - Fix duplicated schema definitions

## 0.1.2

### Patch Changes

- [#2934](https://github.com/graphql-hive/graphql-inspector/pull/2934)
  [`14b4410`](https://github.com/graphql-hive/graphql-inspector/commit/14b4410d68e71275f3468e764442e11618103a02)
  Thanks [@jdolle](https://github.com/jdolle)! - Add support for "extend schema" syntax to
  `@graphql-inspector/core`'s `diff` function and `@graphql/inspector/patch`. This allows directives
  to be defined on the schema such as `extend schema @link(...)` for federation

## 0.1.1

### Patch Changes

- [#2930](https://github.com/graphql-hive/graphql-inspector/pull/2930)
  [`4a37c05`](https://github.com/graphql-hive/graphql-inspector/commit/4a37c05a03e5c8755550a69e9fe23bd83b2cd0c9)
  Thanks [@jdolle](https://github.com/jdolle)! - Add directive definition changes first; adjust
  adding repeat directive change

## 0.1.0

### Minor Changes

- [#2923](https://github.com/graphql-hive/graphql-inspector/pull/2923)
  [`9bfc094`](https://github.com/graphql-hive/graphql-inspector/commit/9bfc094ab3e3529f6ed4e68ecd250d496b88e23e)
  Thanks [@jdolle](https://github.com/jdolle)! - Adjust SCHEMA\_\*\_TYPE_CHANGED changes to use null
  instead of 'unknown' when these types are not defined and improve the change messages.

## 0.0.1

### Patch Changes

- [#2893](https://github.com/graphql-hive/graphql-inspector/pull/2893)
  [`ef13125`](https://github.com/graphql-hive/graphql-inspector/commit/ef131254cc4f33efa52e8e48b842cdbd35f50d00)
  Thanks [@jdolle](https://github.com/jdolle)! - Initial release. Patch applies a list of changes
  (output from `@graphql-inspector/core`'s `diff`) to a GraphQL Schema.

  Example usage:

  ```typescript
  import { buildSchema } from 'graphql'
  import { diff } from '@graphql-inspector/core'
  import { patchSchema } from '@graphql-inspector/patch'

  const schemaA = buildSchema(before, { assumeValid: true, assumeValidSDL: true })
  const schemaB = buildSchema(after, { assumeValid: true, assumeValidSDL: true })

  const changes = await diff(schemaA, schemaB)
  const patched = patchSchema(schemaA, changes)
  ```

  If working from an AST, you may alternatively use the exported `patch` function. But be careful to
  make sure directives are included in your AST or those changes will be missed.
