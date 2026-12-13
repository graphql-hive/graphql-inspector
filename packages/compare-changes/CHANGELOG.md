# @graphql-inspector/compare-changes

## 2.1.0

### Minor Changes

- [#2951](https://github.com/graphql-hive/graphql-inspector/pull/2951)
  [`bba1962`](https://github.com/graphql-hive/graphql-inspector/commit/bba196234306c3cebc0c1094b5cd1f80d4526e6c)
  Thanks [@amritatwal](https://github.com/amritatwal)! - `diff` now reports deprecation changes on
  field arguments and input fields, the same way it already does for object and interface fields.
  There are ten new change types, all `NON_BREAKING`:

  - `FIELD_ARGUMENT_DEPRECATION_ADDED` and `INPUT_FIELD_DEPRECATION_ADDED`
  - `FIELD_ARGUMENT_DEPRECATION_REMOVED` and `INPUT_FIELD_DEPRECATION_REMOVED`
  - `FIELD_ARGUMENT_DEPRECATION_REASON_ADDED` and `INPUT_FIELD_DEPRECATION_REASON_ADDED`
  - `FIELD_ARGUMENT_DEPRECATION_REASON_CHANGED` and `INPUT_FIELD_DEPRECATION_REASON_CHANGED`
  - `FIELD_ARGUMENT_DEPRECATION_REASON_REMOVED` and `INPUT_FIELD_DEPRECATION_REASON_REMOVED`

  Each one has a matching `*FromMeta` builder and `*Change` type exported from
  `@graphql-inspector/core`. Because they are read from `deprecationReason`, they are also reported
  when a schema has no AST, for example one built from an introspection result that includes
  deprecated input values.

  With the `simplifyChanges` rule, each of these edits is now reported only as one of the new
  changes. The `DIRECTIVE_USAGE_*` changes for that `@deprecated` usage, which is how these edits
  were reported before, are dropped. Anyone matching on those change types to find argument or input
  field deprecations should match the new ones instead. Without the rule, both are reported.

  `@graphql-inspector/compare-changes` can compare the new change types.

  `@graphql-inspector/patch` applies the new change types, so a diff that went through
  `simplifyChanges` or that compared schemas without an AST can be patched. When a diff carries both
  the deprecation change and the `DIRECTIVE_USAGE_*` changes for the same edit, the second one finds
  the schema already patched and is reported to `onError` as a no-op, which the built-in error
  handlers ignore. For the same reason, `DIRECTIVE_USAGE_ARGUMENT_ADDED` for an argument that
  already has that exact value is now a no-op instead of a value mismatch.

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

## 0.1.0

### Minor Changes

- [#2939](https://github.com/graphql-hive/graphql-inspector/pull/2939)
  [`56663a0`](https://github.com/graphql-hive/graphql-inspector/commit/56663a0fdc4046d015e48d44bb53da54d1902ba1)
  Thanks [@jdolle](https://github.com/jdolle)! - Initial release. Exposes a utility function for
  checking equivalency of changes output from the "@graphql-inspector/core" diff function.
