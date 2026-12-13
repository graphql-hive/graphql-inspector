# @graphql-inspector/core

## 9.1.0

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

- [#3036](https://github.com/graphql-hive/graphql-inspector/pull/3036)
  [`bf894a1`](https://github.com/graphql-hive/graphql-inspector/commit/bf894a176ba67556d2d7dc8a36a3e4c4aa726ae2)
  Thanks [@jdolle](https://github.com/jdolle)! - `FIELD_ARGUMENT_TYPE_CHANGED` and
  `INPUT_FIELD_TYPE_CHANGED` now include the new argument's or input field's default value in their
  `meta`, as `newDefaultValue`. This is a new optional key, so the structure of the `meta` payload
  changes. It is stringified the same way as the default values in `FIELD_ARGUMENT_DEFAULT_CHANGED`
  and `INPUT_FIELD_DEFAULT_VALUE_CHANGED`, and it is present only when the new argument or input
  field has a default value.

  This tells you whether a change from `String` to `String!` breaks operations that leave the value
  out. With a default value, those operations keep working and only operations that pass `null`
  fail. The criticality is unchanged: both changes are still `BREAKING`.

  The `meta` of type changes without a default value is unchanged. If you hash, store or compare
  `meta`, type changes on an argument or input field that has a default value now produce a
  different `meta` than before.

## 9.0.0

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

### Patch Changes

- [#3018](https://github.com/graphql-hive/graphql-inspector/pull/3018)
  [`b466a9a`](https://github.com/graphql-hive/graphql-inspector/commit/b466a9af5e621b5e2baf4b1bc7d548f035d73464)
  Thanks [@jdolle](https://github.com/jdolle)! - The `ignoreDescriptionChanges` rule now also
  ignores descriptions that are added to or removed from a type (`TYPE_DESCRIPTION_ADDED` and
  `TYPE_DESCRIPTION_REMOVED`). Previously only `TYPE_DESCRIPTION_CHANGED` was ignored, so adding or
  removing a type description was still reported.

## 8.2.0

### Minor Changes

- [#3016](https://github.com/graphql-hive/graphql-inspector/pull/3016)
  [`7f2f4d7`](https://github.com/graphql-hive/graphql-inspector/commit/7f2f4d7c8700e411e7fe6b460762ca9e635c75c0)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Change messages now name schema elements with
  GraphQL schema coordinates, for example `Object field 'Product.name' was added` or
  `Directive '@feature' was added`. Directive usage argument messages also name where the directive
  is applied, for example `Argument 'name' was added to '@tag' on field 'Query.a'`. The wording of
  most messages changed, so anyone matching on message text should update their patterns.

## 8.1.5

### Patch Changes

- [#2999](https://github.com/graphql-hive/graphql-inspector/pull/2999)
  [`3e5344e`](https://github.com/graphql-hive/graphql-inspector/commit/3e5344ec57b30a656c3ef31b4017a41556cb1ec6)
  Thanks [@eddeee888](https://github.com/eddeee888)! - `DIRECTIVE_ARGUMENT_ADDED` now takes the
  argument's default value into account, the same way `FIELD_ARGUMENT_ADDED` does. Adding an
  argument with a default value to an existing directive is reported as `DANGEROUS` instead of
  `BREAKING` (non-null) or `NON_BREAKING` (nullable). Adding a non-null argument without a default
  value is still `BREAKING`.

- [#3012](https://github.com/graphql-hive/graphql-inspector/pull/3012)
  [`1b386ed`](https://github.com/graphql-hive/graphql-inspector/commit/1b386ed18e58c8d40ca236c5d57adc421e4e0c45)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `coverage()` root operation stats so each
  root field is counted once and custom root type names are supported.

## 8.1.4

### Patch Changes

- [#3003](https://github.com/graphql-hive/graphql-inspector/pull/3003)
  [`877ad2b`](https://github.com/graphql-hive/graphql-inspector/commit/877ad2baaf7604ac33f15b8f234b90e8e479684e)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Report `FIELD_ARGUMENT_DEFAULT_CHANGED` (and the
  directive/input field equivalents) when a nested input field default changes on GraphQL 17,
  matching GraphQL 16 behavior.

## 8.1.3

### Patch Changes

- [#3006](https://github.com/graphql-hive/graphql-inspector/pull/3006)
  [`2820dd8`](https://github.com/graphql-hive/graphql-inspector/commit/2820dd8b9bd28c9680737d442831f991ffe80320)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Speed up `diff` with the `simplifyChanges` rule for
  large schema additions. The changes nested under an added type or directive (its fields,
  arguments, directive usages, ...) are no longer computed, since `simplifyChanges` removes them
  anyway. The result is unchanged, but rules that run before `simplifyChanges` no longer receive
  these nested changes.

## 8.1.2

### Patch Changes

- [#3004](https://github.com/graphql-hive/graphql-inspector/pull/3004)
  [`a24f2d2`](https://github.com/graphql-hive/graphql-inspector/commit/a24f2d21d5ab4cf553f1d728ef98644c59fa3e1c)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Speed up the `simplifyChanges` diff rule for large
  additions, such as a new type with many fields.

## 8.1.1

### Patch Changes

- [#2998](https://github.com/graphql-hive/graphql-inspector/pull/2998)
  [`ab6b90d`](https://github.com/graphql-hive/graphql-inspector/commit/ab6b90d7f2d9de07a0160106f09ea8ff4c14003f)
  Thanks [@eddeee888](https://github.com/eddeee888)! - `coverage()` no longer throws when a document
  selects the `__type` introspection field. All `__`-prefixed meta-fields (`__typename`, `__schema`,
  `__type`) are skipped.

- [#3001](https://github.com/graphql-hive/graphql-inspector/pull/3001)
  [`c5dbf87`](https://github.com/graphql-hive/graphql-inspector/commit/c5dbf879e9fef48bc093aea0d9f3ab4cdecebea7)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Improve `diff()` performance on schemas with many
  directive usages (e.g. federation supergraphs). Directive argument values are now compared
  structurally instead of printing both AST values to strings.

- [#3002](https://github.com/graphql-hive/graphql-inspector/pull/3002)
  [`9c84845`](https://github.com/graphql-hive/graphql-inspector/commit/9c848454b997c23c98286483167383879558d24e)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Speed up `diff()` for large schemas where most of
  the schema is unchanged (e.g. federation supergraphs). Unchanged fields are now skipped with a
  single cheap check, and unchanged directive usages, lists, type references and scalar/enum default
  values are detected without allocating intermediate maps, strings or coerced values.

## 8.1.0

### Minor Changes

- [#2987](https://github.com/graphql-hive/graphql-inspector/pull/2987)
  [`6a147fc`](https://github.com/graphql-hive/graphql-inspector/commit/6a147fcb9670e4805544e78059bacf1f7678b798)
  Thanks [@eddeee888](https://github.com/eddeee888)! - `diff` no longer reports directive usages,
  such as `@deprecated`, as added or removed when one of the two schemas has no AST (for example, it
  was built from introspection). Those comparisons are skipped for the whole diff. When exactly one
  schema has an AST, the new optional `onWarning` option is called once with `{ message }`, which
  the CLI and GitHub Action print as a warning.

## 8.0.3

### Patch Changes

- [#2991](https://github.com/graphql-hive/graphql-inspector/pull/2991)
  [`70745e6`](https://github.com/graphql-hive/graphql-inspector/commit/70745e66e20a3b741cb75e1143d3a9afb1dfd7a5)
  Thanks [@jdolle](https://github.com/jdolle)! - `FIELD_ARGUMENT_ADDED` now reports a nullable
  argument without a default value, added to an existing field, as `NON_BREAKING` instead of
  `DANGEROUS`: existing operations stay valid and the field receives no value for the argument,
  exactly as before. The other cases are unchanged: a non-null argument without a default value is
  `BREAKING`, and any argument with a default value is `DANGEROUS`, because operations that do not
  provide it now receive the default. The change also carries a `criticality.reason` that explains
  the assigned level.

## 8.0.2

### Patch Changes

- [#2989](https://github.com/graphql-hive/graphql-inspector/pull/2989)
  [`a6f36e3`](https://github.com/graphql-hive/graphql-inspector/commit/a6f36e3e241eb73d69a983cdcafb24815d4febc9)
  Thanks [@jdolle](https://github.com/jdolle)! - `simplifyChanges` no longer hides changes to a node
  when a description, interface, union member, directive location or directive argument was added to
  that same node in the diff. The rule treated those additions like the addition of a whole node, so
  every later change at the same path or directly below it was dropped. The following changes were
  hidden before and are reported again:

  - On a field whose description was added: `FIELD_TYPE_CHANGED`, `FIELD_ARGUMENT_ADDED`,
    `FIELD_ARGUMENT_REMOVED`, `FIELD_ARGUMENT_TYPE_CHANGED`, `FIELD_DEPRECATION_ADDED` and
    `DIRECTIVE_USAGE_FIELD_DEFINITION_ADDED`.
  - On an input field whose description was added: `INPUT_FIELD_TYPE_CHANGED`,
    `INPUT_FIELD_DEFAULT_VALUE_CHANGED` and `DIRECTIVE_USAGE_INPUT_FIELD_DEFINITION_ADDED`.
  - On a type that gained an interface: `FIELD_ADDED`, `FIELD_REMOVED` and `FIELD_TYPE_CHANGED` on
    that type, `DIRECTIVE_USAGE_OBJECT_ADDED`, and every `OBJECT_TYPE_INTERFACE_ADDED` after the
    first.
  - On a union that gained a member: every `UNION_MEMBER_ADDED` after the first, and
    `DIRECTIVE_USAGE_UNION_MEMBER_ADDED`.
  - On a directive that gained a location: `DIRECTIVE_LOCATION_REMOVED`, every
    `DIRECTIVE_LOCATION_ADDED` after the first, `DIRECTIVE_ARGUMENT_ADDED`,
    `DIRECTIVE_ARGUMENT_REMOVED`, `DIRECTIVE_ARGUMENT_TYPE_CHANGED` and
    `DIRECTIVE_ARGUMENT_DEFAULT_VALUE_CHANGED`.
  - On a directive that gained an argument: every `DIRECTIVE_ARGUMENT_ADDED` after the first, and
    `DIRECTIVE_ARGUMENT_TYPE_CHANGED`, `DIRECTIVE_ARGUMENT_DEFAULT_VALUE_CHANGED` and
    `DIRECTIVE_ARGUMENT_DESCRIPTION_CHANGED` on its other arguments.

## 8.0.1

### Patch Changes

- [#2982](https://github.com/graphql-hive/graphql-inspector/pull/2982)
  [`1912c6b`](https://github.com/graphql-hive/graphql-inspector/commit/1912c6bac69f7e4df9b908b3abef23736f9f5038)
  Thanks [@cpruijsen](https://github.com/cpruijsen)! - Fix `validate` failing when a `...` sequence
  occurs inside a string literal in a query or fragment. Fragment references are now collected from
  the parsed AST instead of a regular expression over the printed document.

## 8.0.0

### Major Changes

- [#2965](https://github.com/graphql-hive/graphql-inspector/pull/2965)
  [`f640d71`](https://github.com/graphql-hive/graphql-inspector/commit/f640d7126c7862b7ceeb88de6c17d8dd9df19397)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Add support for `graphql-js@17`.

  **BREAKING** Drop support for Node.js 20

  **BREAKING** Drop support for GraphQL 14 and 15

## 7.1.3

### Patch Changes

- [#2952](https://github.com/graphql-hive/graphql-inspector/pull/2952)
  [`3b341d4`](https://github.com/graphql-hive/graphql-inspector/commit/3b341d44a4eb676919b3932ebeec1057aa09d633)
  Thanks [@jdolle](https://github.com/jdolle)! - "INPUT_FIELD_ADDED" is now classified as Dangerous
  (was NonBreaking) when the added field has a default value, since rolling deploys can expose
  consumers to the default before producers are ready.

## 7.1.2

### Patch Changes

- [#2934](https://github.com/graphql-hive/graphql-inspector/pull/2934)
  [`14b4410`](https://github.com/graphql-hive/graphql-inspector/commit/14b4410d68e71275f3468e764442e11618103a02)
  Thanks [@jdolle](https://github.com/jdolle)! - Add support for "extend schema" syntax to
  `@graphql-inspector/core`'s `diff` function and `@graphql/inspector/patch`. This allows directives
  to be defined on the schema such as `extend schema @link(...)` for federation

## 7.1.1

### Patch Changes

- [#2930](https://github.com/graphql-hive/graphql-inspector/pull/2930)
  [`4a37c05`](https://github.com/graphql-hive/graphql-inspector/commit/4a37c05a03e5c8755550a69e9fe23bd83b2cd0c9)
  Thanks [@jdolle](https://github.com/jdolle)! - Add directive definition changes first; adjust
  adding repeat directive change

## 7.1.0

### Minor Changes

- [#2923](https://github.com/graphql-hive/graphql-inspector/pull/2923)
  [`9bfc094`](https://github.com/graphql-hive/graphql-inspector/commit/9bfc094ab3e3529f6ed4e68ecd250d496b88e23e)
  Thanks [@jdolle](https://github.com/jdolle)! - Adjust SCHEMA\_\*\_TYPE_CHANGED changes to use null
  instead of 'unknown' when these types are not defined and improve the change messages.

- [#2923](https://github.com/graphql-hive/graphql-inspector/pull/2923)
  [`9bfc094`](https://github.com/graphql-hive/graphql-inspector/commit/9bfc094ab3e3529f6ed4e68ecd250d496b88e23e)
  Thanks [@jdolle](https://github.com/jdolle)! - diff can be passed null schemas. This lets it
  output the full list of additions on the new schema.

## 7.0.4

### Patch Changes

- [#2924](https://github.com/graphql-hive/graphql-inspector/pull/2924)
  [`74fcea7`](https://github.com/graphql-hive/graphql-inspector/commit/74fcea7ad01f72382a887033f4b3594b4f50e9c9)
  Thanks [@adambenhassen](https://github.com/adambenhassen)! - Escape single quotes in diff change
  messages for descriptions and deprecation reasons

  Improve description change messages to show "was added" or "was removed" instead of "changed from
  'undefined' to X"

## 7.0.3

### Patch Changes

- [#2921](https://github.com/graphql-hive/graphql-inspector/pull/2921)
  [`088cd4f`](https://github.com/graphql-hive/graphql-inspector/commit/088cd4f584f30b96d82be0ffabdae097160c7f1c)
  Thanks [@jdolle](https://github.com/jdolle)! - Fix simplifyChanges for sibling changes. E.g. if
  User.foo and User.bar were added, then the later would be filtered out when it shouldn't be
  filtered.

## 7.0.2

### Patch Changes

- [#2919](https://github.com/graphql-hive/graphql-inspector/pull/2919)
  [`511afb5`](https://github.com/graphql-hive/graphql-inspector/commit/511afb548783aa58753617718d59c67b583458bb)
  Thanks [@jdolle](https://github.com/jdolle)! - export directiveRepeatableAddedFromMeta and
  directiveRepeatableRemovedFromMeta

## 7.0.1

### Patch Changes

- [#2916](https://github.com/graphql-hive/graphql-inspector/pull/2916)
  [`91b8450`](https://github.com/graphql-hive/graphql-inspector/commit/91b8450d9fd8176f948e1d759e07df04bf94c57f)
  Thanks [@jdolle](https://github.com/jdolle)! - export DirectiveRepeatableAddedChange and
  DirectiveRepeatableRemovedChange

## 7.0.0

### Major Changes

- [#2893](https://github.com/graphql-hive/graphql-inspector/pull/2893)
  [`ef13125`](https://github.com/graphql-hive/graphql-inspector/commit/ef131254cc4f33efa52e8e48b842cdbd35f50d00)
  Thanks [@jdolle](https://github.com/jdolle)! - This is a major change to `@graphql-inspector/core`
  and introduces a new `@graphql-inspector/patch` package, which applies changes output from `diff`
  on top of a schema -- essentially rebasing these changes onto any schema.

  These changes include:

  - Numerous adjustments to Change types to create more accurate severity levels, such as a boolean
    indicating if the change applies to a new type or an existing type.
  - Adjustmented the "path" on several change types in order to consistently map to the exact AST
    node being changed. For example, `EnumValueDeprecationReasonAdded`'s path previously referenced
    the enumValue (e.g. `EnumName.value`), not the deprecated directive (e.g.
    `EnumName.value.@deprecated`).
  - Added new attributes in order to provide enough context for a new "@graphql-inspector/patch"
    function to apply changes accurately.
  - Added support for repeatable directives
  - Includes all nested changes in `diff` output when a new node is added. This can dramatically
    increase the number of changes listed which can be noisy, but it makes it possible for
    "@graphql-inspector/patch" to apply all changes from a schema. This can be optionally filtered
    using a newly exported `DiffRule.simplifyChanges` rule.

  For example, given an existing schema:

  ```graphql
  type User {
    id: ID!
    name: String!
  }
  ```

  And a diff schema:

  ```graphql
  type User {
    id: ID!
    name: String!
    address: Address
  }

  type Address {
    line1: String!
    line2: String!
  }
  ```

  Then previously the output would be:

  ```json
  [
    {
      "criticality": {
        "level": "NON_BREAKING"
      },
      "message": "Type 'Address' was added",
      "meta": {
        "addedTypeKind": "ObjectTypeDefinition",
        "addedTypeName": "Address"
      },
      "path": "Address",
      "type": "TYPE_ADDED"
    },
    {
      "criticality": {
        "level": "NON_BREAKING"
      },
      "message": "Field 'address' was added to object type 'User'",
      "meta": {
        "addedFieldName": "address",
        "addedFieldReturnType": "Address",
        "typeName": "User",
        "typeType": "object type"
      },
      "path": "User.address",
      "type": "FIELD_ADDED"
    }
  ]
  ```

  But now the output also includes the fields inside the new `Address` type:

  ```json
  [
    {
      "criticality": {
        "level": "NON_BREAKING"
      },
      "message": "Type 'Address' was added",
      "meta": {
        "addedTypeKind": "ObjectTypeDefinition",
        "addedTypeName": "Address"
      },
      "path": "Address",
      "type": "TYPE_ADDED"
    },
    {
      "criticality": {
        "level": "NON_BREAKING"
      },
      "message": "Field 'line1' was added to object type 'Address'",
      "meta": {
        "addedFieldName": "line1",
        "addedFieldReturnType": "String!",
        "typeName": "Address",
        "typeType": "object type"
      },
      "path": "Address.line1",
      "type": "FIELD_ADDED"
    },
    {
      "criticality": {
        "level": "NON_BREAKING"
      },
      "message": "Field 'line2' was added to object type 'Address'",
      "meta": {
        "addedFieldName": "line2",
        "addedFieldReturnType": "String!",
        "typeName": "Address",
        "typeType": "object type"
      },
      "path": "Address.line2",
      "type": "FIELD_ADDED"
    },
    {
      "criticality": {
        "level": "NON_BREAKING"
      },
      "message": "Field 'address' was added to object type 'User'",
      "meta": {
        "addedFieldName": "address",
        "addedFieldReturnType": "Address",
        "typeName": "User",
        "typeType": "object type"
      },
      "path": "User.address",
      "type": "FIELD_ADDED"
    }
  ]
  ```

  These additional changes can be filtered using a new rule:

  ```js
  import { diff, DiffRule } from '@graphql-inspector/core'

  const changes = await diff(a, b, [DiffRule.simplifyChanges])
  ```

### Minor Changes

- [#2900](https://github.com/graphql-hive/graphql-inspector/pull/2900)
  [`2fc8b25`](https://github.com/graphql-hive/graphql-inspector/commit/2fc8b254b425b63781b59c5913b7043a3f95c68a)
  Thanks [@emileriksson](https://github.com/emileriksson)! - Apollo Federation v2 support.
  Introduced built-in Federation v2 directives and a new CLI flag --federationV2 to enable
  processing schemas that use them.

## 6.4.1

### Patch Changes

- [#2908](https://github.com/graphql-hive/graphql-inspector/pull/2908)
  [`4f1e1c1`](https://github.com/graphql-hive/graphql-inspector/commit/4f1e1c1442c89adb244356333061df6ebb4156bb)
  Thanks [@adambenhassen](https://github.com/adambenhassen)! - fix payload missing directive change
  type

## 6.4.0

### Minor Changes

- [#2904](https://github.com/graphql-hive/graphql-inspector/pull/2904)
  [`ad7e04b`](https://github.com/graphql-hive/graphql-inspector/commit/ad7e04b557256ec3cf9ac3a003d4d5e348c05bfa)
  Thanks [@adambenhassen](https://github.com/adambenhassen)! - Escape single quotes in all enum
  descriptions and deprecation reasons

## 6.3.0

### Minor Changes

- [#2906](https://github.com/graphql-hive/graphql-inspector/pull/2906)
  [`2d22d32`](https://github.com/graphql-hive/graphql-inspector/commit/2d22d32b2d24dbc8f922007fcecc339c38bdb9cb)
  Thanks [@adambenhassen](https://github.com/adambenhassen)! - add missing change detection of
  directive field usage and exports 'directiveUsageFieldAddedFromMeta' &
  'directiveUsageFieldRemovedFromMeta'

- [#2838](https://github.com/graphql-hive/graphql-inspector/pull/2838)
  [`416a9ce`](https://github.com/graphql-hive/graphql-inspector/commit/416a9ce9b44ba3859388dd625026067aba1f0a49)
  Thanks [@egoodwinx](https://github.com/egoodwinx)! - Updated removing field message to contain
  more information on why its a breaking change such as if the field is a union or indirectly
  referenced.

## 6.2.1

### Patch Changes

- [#2831](https://github.com/kamilkisiela/graphql-inspector/pull/2831)
  [`5854b64`](https://github.com/kamilkisiela/graphql-inspector/commit/5854b64ca37e3aace4f831d28e8ce19e018bab99)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Change CriticalityLevel to Dangerous when
  directive removed

## 6.2.0

### Minor Changes

- [#2827](https://github.com/kamilkisiela/graphql-inspector/pull/2827)
  [`60d674d`](https://github.com/kamilkisiela/graphql-inspector/commit/60d674d1a72ed61cfc5ffbd44d46f87e54ddb858)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Added missing types to Change type and fix
  typo "DirectiveUsageInputObjectdRemovedChange" to "DirectiveUsageInputObjectRemovedChange"

## 6.1.0

### Minor Changes

- [#2775](https://github.com/kamilkisiela/graphql-inspector/pull/2775)
  [`0e40ebd`](https://github.com/kamilkisiela/graphql-inspector/commit/0e40ebd046dafa2d4542b837c69ba221c73cf873)
  Thanks [@DanteUkraine](https://github.com/DanteUkraine)! - Fix: coverage calculation improvements:
  Covered Queries & Covered Mutations & Covered Subscriptions

- [#2773](https://github.com/kamilkisiela/graphql-inspector/pull/2773)
  [`6e3ccc9`](https://github.com/kamilkisiela/graphql-inspector/commit/6e3ccc900c4589025e3b77079b828ea5a725a33b)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix export `ChangeType` from core package.

### Patch Changes

- [#2765](https://github.com/kamilkisiela/graphql-inspector/pull/2765)
  [`27edee1`](https://github.com/kamilkisiela/graphql-inspector/commit/27edee15d838856228855fb5e481149aa27b3de9)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`dependency-graph@1.0.0` ↗︎](https://www.npmjs.com/package/dependency-graph/v/1.0.0) (from
    `0.11.0`, in `dependencies`)

## 6.0.1

### Patch Changes

- [#2747](https://github.com/kamilkisiela/graphql-inspector/pull/2747)
  [`9c36138`](https://github.com/kamilkisiela/graphql-inspector/commit/9c3613806803343af8e3081ffc6fea243cea72b2)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency
    [`object-inspect@1.13.1` ↗︎](https://www.npmjs.com/package/object-inspect/v/1.13.1) (from
    `1.12.3`, in `dependencies`)

## 6.0.0

### Major Changes

- [#2719](https://github.com/kamilkisiela/graphql-inspector/pull/2719)
  [`50874f2`](https://github.com/kamilkisiela/graphql-inspector/commit/50874f2d35d0d5ffda133bb35bb7ce0f8cdb64c3)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Upgrade the Node version from 16 to 18, as
  the minimum required version is now 18. Additionally, ensure that GraphQL Yoga is upgraded to
  version 5.

## 5.1.0

### Minor Changes

- [#2673](https://github.com/kamilkisiela/graphql-inspector/pull/2673)
  [`831703cc`](https://github.com/kamilkisiela/graphql-inspector/commit/831703cc503bb91972776fb888db60911da3eb99)
  Thanks [@kamilkisiela](https://github.com/kamilkisiela)! - Add metadata (with change field in it)
  to checkUsage function of ConsiderUsage rule

- [#2667](https://github.com/kamilkisiela/graphql-inspector/pull/2667)
  [`06581e0d`](https://github.com/kamilkisiela/graphql-inspector/commit/06581e0d0e992f09c5f321adb73a30fe9b378f34)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Replace ChangeType enum with const strings

## 5.0.2

### Patch Changes

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.6.2` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.2) (from
    `2.6.0`, in `dependencies`)

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Patch update - dependencies

## 5.0.1

### Patch Changes

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.6.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.0) (from
    `2.5.3`, in `dependencies`)

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies for all packages.

## 5.0.0

### Major Changes

- [#2510](https://github.com/kamilkisiela/graphql-inspector/pull/2510)
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update major dependcies & drop node 14

### Patch Changes

- [#2510](https://github.com/kamilkisiela/graphql-inspector/pull/2510)
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.5.3` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.3) (from
    `2.5.0`, in `dependencies`)

- [#2425](https://github.com/kamilkisiela/graphql-inspector/pull/2425)
  [`cc303a99`](https://github.com/kamilkisiela/graphql-inspector/commit/cc303a99829c6fbe7800a7259a69ef8e04e88c8b)
  Thanks [@jirikuncar](https://github.com/jirikuncar)! - Fix typo for numFiledsCovered to
  numFieldsCovered

## 4.2.2

### Patch Changes

- [#2452](https://github.com/kamilkisiela/graphql-inspector/pull/2452)
  [`1b1b954c`](https://github.com/kamilkisiela/graphql-inspector/commit/1b1b954ca7b67a86f4eeef82737559e09fff09c1)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Add a new stats display for coverage
  command + display new Total queries / mutations / Sub

## 4.2.1

### Patch Changes

- [#2461](https://github.com/kamilkisiela/graphql-inspector/pull/2461)
  [`53dae663`](https://github.com/kamilkisiela/graphql-inspector/commit/53dae6636ef99d35ba2d4606b5000580983c9230)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix complexity importing for validate

## 4.2.0

### Minor Changes

- [#2210](https://github.com/kamilkisiela/graphql-inspector/pull/2210)
  [`1180f761`](https://github.com/kamilkisiela/graphql-inspector/commit/1180f7614f2cf8c68410be07e1a7615c8bb83625)
  Thanks [@taitruong007](https://github.com/taitruong007)! - Support validate by complexity score

## 4.1.1

### Patch Changes

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `^2.0.0`, in `dependencies`)

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies

## 4.1.0

### Minor Changes

- [#2392](https://github.com/kamilkisiela/graphql-inspector/pull/2392)
  [`3184249b`](https://github.com/kamilkisiela/graphql-inspector/commit/3184249bc3a912ca04e934efd0fb5b978eb95ce7)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Wrap string values in quotes, so they can be
  differentiated from types.

  ```diff
  - Input field 'Foo.b' default value changed from 'undefined' to 'Bbb'
  + Input field 'Foo.b' default value changed from 'undefined' to '"Bbb"'
  ```

- [#2392](https://github.com/kamilkisiela/graphql-inspector/pull/2392)
  [`3184249b`](https://github.com/kamilkisiela/graphql-inspector/commit/3184249bc3a912ca04e934efd0fb5b978eb95ce7)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Add `isSafeBasedOnUsage` to `Criticality` type.
  This value is set to `true` in case the criticality is set to `CriticalityLevel.Dangerous` based
  on usage. This is helpful for statistics.

- [#2392](https://github.com/kamilkisiela/graphql-inspector/pull/2392)
  [`3184249b`](https://github.com/kamilkisiela/graphql-inspector/commit/3184249bc3a912ca04e934efd0fb5b978eb95ce7)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - include meta data in the changes that are machine
  processable. This is useful if you want to efficiently store the changes in some database and
  later-on reconstruct the full change objects.

  ```ts
  export type FieldDescriptionChangedChange = {
    type: ChangeType.FieldDescriptionChanged
    meta: {
      typeName: string
      fieldName: string
      oldDescription: string
      newDescription: string
    }
  }
  ```

  You can construct the full `Change` object from the `type` and `meta` properties.

  ```ts
  import { ChangeType, fieldDescriptionChangedFromMeta } from '@graphql-inspector/core'

  console.log(
    fieldDescriptionChangedFromMeta({
      type: ChangeType.FieldDescriptionChanged,
      meta: {
        typeName: 'Foo',
        fieldName: 'bar',
        oldDescription: 'This is the old description',
        newDescription: 'This is the new description'
      }
    })
  )
  ```

  console.log output:

  ```ts
  {
    type: 'FIELD_DESCRIPTION_CHANGED',
    criticality: { level: 'NON_BREAKING' },
    message: "Field 'Foo.bar' description changed from 'This is the old description' to 'This is the new description'",
    meta: {
      typeName: 'Foo',
      fieldName: 'bar',
      oldDescription: 'This is the old description',
      newDescription: 'This is the new description'
    },
    path: 'Foo.bar'
  }
  ```

## 4.0.3

### Patch Changes

- [#2419](https://github.com/kamilkisiela/graphql-inspector/pull/2419)
  [`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update `bob` version -> change the way we
  build the packages (Dist folder build now esm and cjs versions)

## 4.0.2

### Patch Changes

- [#2412](https://github.com/kamilkisiela/graphql-inspector/pull/2412)
  [`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)
  Thanks [@dotansimha](https://github.com/dotansimha)! - Bump all packages to fix issues with
  previous release

## 4.0.1

### Patch Changes

- [#2393](https://github.com/kamilkisiela/graphql-inspector/pull/2393)
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency
    [`graphql@^13.0.0 || ^14.0.0 || ^15.0.0 || ^16.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/13.0.0)
    (from `^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0`, in `peerDependencies`)

- [#2404](https://github.com/kamilkisiela/graphql-inspector/pull/2404)
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8)
  Thanks [@dotansimha](https://github.com/dotansimha)! - dependencies updates:
  - Updated dependency
    [`graphql@^14.0.0 || ^15.0.0 || ^16.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/14.0.0)
    (from `^13.0.0 || ^14.0.0 || ^15.0.0 || ^16.0.0`, in `peerDependencies`)

## 4.0.0

### Major Changes

- [#2341](https://github.com/kamilkisiela/graphql-inspector/pull/2341)
  [`b17ee0a3`](https://github.com/kamilkisiela/graphql-inspector/commit/b17ee0a380a7153bf4c0a1a23e5a725726e51d0f)
  Thanks [@velias](https://github.com/velias)! - fix: core bump to patch coverage

## 3.5.1

### Patch Changes

- [#2302](https://github.com/kamilkisiela/graphql-inspector/pull/2302)
  [`dd840130`](https://github.com/kamilkisiela/graphql-inspector/commit/dd8401300512497adb4301e1f2004865941b132f)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`object-inspect@1.12.3` ↗︎](https://www.npmjs.com/package/object-inspect/v/1.12.3) (from
    `1.10.3`, in `dependencies`)

## 3.5.0

### Minor Changes

- [#2240](https://github.com/kamilkisiela/graphql-inspector/pull/2240)
  [`ca29cdd1`](https://github.com/kamilkisiela/graphql-inspector/commit/ca29cdd11287c44480f1f06d8577f4f1ee1a5d96)
  Thanks [@Tohaker](https://github.com/Tohaker)! - suppressRemovalOfDeprecatedField rule will now
  mark removed types as dangerous
