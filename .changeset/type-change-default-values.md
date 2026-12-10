---
'@graphql-inspector/core': minor
---

`FIELD_ARGUMENT_TYPE_CHANGED` and `INPUT_FIELD_TYPE_CHANGED` now include the new argument's or input
field's default value in their `meta`, as `newDefaultValue`. This is a new optional key, so the
structure of the `meta` payload changes. It is stringified the same way as the default values in
`FIELD_ARGUMENT_DEFAULT_CHANGED` and `INPUT_FIELD_DEFAULT_VALUE_CHANGED`, and it is present only when
the new argument or input field has a default value.

This tells you whether a change from `String` to `String!` breaks operations that leave the value
out. With a default value, those operations keep working and only operations that pass `null` fail.
The criticality is unchanged: both changes are still `BREAKING`.

The `meta` of type changes without a default value is unchanged. If you hash, store or compare
`meta`, type changes on an argument or input field that has a default value now produce a different
`meta` than before.
