---
'@graphql-inspector/core': minor
'@graphql-inspector/compare-changes': minor
'@graphql-inspector/patch': minor
---

`diff` now reports deprecation changes on field arguments and input fields, the same way it already
does for object and interface fields. There are ten new change types, all `NON_BREAKING`:

- `FIELD_ARGUMENT_DEPRECATION_ADDED` and `INPUT_FIELD_DEPRECATION_ADDED`
- `FIELD_ARGUMENT_DEPRECATION_REMOVED` and `INPUT_FIELD_DEPRECATION_REMOVED`
- `FIELD_ARGUMENT_DEPRECATION_REASON_ADDED` and `INPUT_FIELD_DEPRECATION_REASON_ADDED`
- `FIELD_ARGUMENT_DEPRECATION_REASON_CHANGED` and `INPUT_FIELD_DEPRECATION_REASON_CHANGED`
- `FIELD_ARGUMENT_DEPRECATION_REASON_REMOVED` and `INPUT_FIELD_DEPRECATION_REASON_REMOVED`

Each one has a matching `*FromMeta` builder and `*Change` type exported from
`@graphql-inspector/core`. Because they are read from `deprecationReason`, they are also reported
when a schema has no AST, for example one built from an introspection result that includes
deprecated input values.

With the `simplifyChanges` rule, each of these edits is now reported only as one of the new changes.
The `DIRECTIVE_USAGE_*` changes for that `@deprecated` usage, which is how these edits were reported
before, are dropped. Anyone matching on those change types to find argument or input field
deprecations should match the new ones instead. Without the rule, both are reported.

`@graphql-inspector/compare-changes` can compare the new change types.

`@graphql-inspector/patch` applies the new change types, so a diff that went through
`simplifyChanges` or that compared schemas without an AST can be patched. When a diff carries both
the deprecation change and the `DIRECTIVE_USAGE_*` changes for the same edit, the second one finds
the schema already patched and is reported to `onError` as a no-op, which the built-in error
handlers ignore. For the same reason, `DIRECTIVE_USAGE_ARGUMENT_ADDED` for an argument that already
has that exact value is now a no-op instead of a value mismatch.
