# @graphql-inspector/action

## 7.0.1

### Patch Changes

- [#3030](https://github.com/graphql-hive/graphql-inspector/pull/3030)
  [`99ba7cf`](https://github.com/graphql-hive/graphql-inspector/commit/99ba7cfc1c23614211d800cb70a516db2dbc39b2)
  Thanks [@jdolle](https://github.com/jdolle)! - Remove the unused `probot`, `js-yaml` and
  `dataloader` dependencies. They were only used by GitHub App helpers that nothing has called since
  the GitHub App was removed, and those helpers are deleted too.

- [#3027](https://github.com/graphql-hive/graphql-inspector/pull/3027)
  [`d1ced43`](https://github.com/graphql-hive/graphql-inspector/commit/d1ced434333774d052a4ebe270fc427259aa8e6e)
  Thanks [@jdolle](https://github.com/jdolle)! - Update dependencies to patched versions to resolve
  security advisories. No major versions changed.

  - `@graphql-inspector/action`: `js-yaml` `^4.3.2` (from `^4.1.1`), `@actions/core` `^1.11.1` (from
    `^1.10.1`) and `@actions/github` `^6.0.1` (from `^6.0.0`). `@actions/github@6.0.0` used `undici`
    without declaring it as a dependency, so the version it loaded depended on how the package
    manager hoisted it; `6.0.1` declares it.
  - `@graphql-inspector/cli`: `@babel/core` `^7.29.6` (from `^7.26.10`).

- [#3033](https://github.com/graphql-hive/graphql-inspector/pull/3033)
  [`eee1220`](https://github.com/graphql-hive/graphql-inspector/commit/eee1220882dfb3a100835a219394a35a6a0169d8)
  Thanks [@jdolle](https://github.com/jdolle)! - Update `@actions/core` to `^2.0.3` and
  `@actions/github` to `^8.0.1`. They use `undici` 6 instead of `undici` 5, which resolves its
  security advisories in the bundled action.
- Updated dependencies
  [[`bba1962`](https://github.com/graphql-hive/graphql-inspector/commit/bba196234306c3cebc0c1094b5cd1f80d4526e6c),
  [`bf894a1`](https://github.com/graphql-hive/graphql-inspector/commit/bf894a176ba67556d2d7dc8a36a3e4c4aa726ae2)]:
  - @graphql-inspector/core@9.1.0

## 7.0.0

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

### Minor Changes

- [#3019](https://github.com/graphql-hive/graphql-inspector/pull/3019)
  [`bbc6c2e`](https://github.com/graphql-hive/graphql-inspector/commit/bbc6c2ef48c3445d68342b4d1cc40215abf37cf2)
  Thanks [@jdolle](https://github.com/jdolle)! - A check that fails on breaking changes now names
  the `approve-label` to add to the pull request in its summary, and a check that passed because of
  that label says so. With `create-action-check: false`, the failure message changes from `failure`
  to `Something is wrong with your schema.` followed by the same label suggestion.

### Patch Changes

- Updated dependencies
  [[`0df276c`](https://github.com/graphql-hive/graphql-inspector/commit/0df276ce544dc20a001aa80809d0735d9e91756a),
  [`b466a9a`](https://github.com/graphql-hive/graphql-inspector/commit/b466a9af5e621b5e2baf4b1bc7d548f035d73464)]:
  - @graphql-inspector/commands@8.0.0
  - @graphql-inspector/core@9.0.0

## 6.2.12

### Patch Changes

- Updated dependencies
  [[`7f2f4d7`](https://github.com/graphql-hive/graphql-inspector/commit/7f2f4d7c8700e411e7fe6b460762ca9e635c75c0)]:
  - @graphql-inspector/core@8.2.0

## 6.2.11

### Patch Changes

- Updated dependencies
  [[`3e5344e`](https://github.com/graphql-hive/graphql-inspector/commit/3e5344ec57b30a656c3ef31b4017a41556cb1ec6),
  [`1b386ed`](https://github.com/graphql-hive/graphql-inspector/commit/1b386ed18e58c8d40ca236c5d57adc421e4e0c45)]:
  - @graphql-inspector/core@8.1.5

## 6.2.10

### Patch Changes

- Updated dependencies
  [[`877ad2b`](https://github.com/graphql-hive/graphql-inspector/commit/877ad2baaf7604ac33f15b8f234b90e8e479684e)]:
  - @graphql-inspector/core@8.1.4

## 6.2.9

### Patch Changes

- Updated dependencies
  [[`2820dd8`](https://github.com/graphql-hive/graphql-inspector/commit/2820dd8b9bd28c9680737d442831f991ffe80320)]:
  - @graphql-inspector/core@8.1.3

## 6.2.8

### Patch Changes

- Updated dependencies
  [[`a24f2d2`](https://github.com/graphql-hive/graphql-inspector/commit/a24f2d21d5ab4cf553f1d728ef98644c59fa3e1c)]:
  - @graphql-inspector/core@8.1.2

## 6.2.7

### Patch Changes

- Updated dependencies
  [[`ab6b90d`](https://github.com/graphql-hive/graphql-inspector/commit/ab6b90d7f2d9de07a0160106f09ea8ff4c14003f),
  [`c5dbf87`](https://github.com/graphql-hive/graphql-inspector/commit/c5dbf879e9fef48bc093aea0d9f3ab4cdecebea7),
  [`9c84845`](https://github.com/graphql-hive/graphql-inspector/commit/9c848454b997c23c98286483167383879558d24e)]:
  - @graphql-inspector/core@8.1.1

## 6.2.6

### Patch Changes

- [#2994](https://github.com/graphql-hive/graphql-inspector/pull/2994)
  [`9038fab`](https://github.com/graphql-hive/graphql-inspector/commit/9038fab7d2844cedbf2e19354e69debca3c668c7)
  Thanks [@ewasarenka](https://github.com/ewasarenka)! - Retry check run updates when GitHub answers
  404 for a check run the action has just created. Each update, including the annotation batches, is
  retried up to three times (1s, 2s, 4s) and only for 404; any other error fails the action as
  before.

## 6.2.5

### Patch Changes

- [#2996](https://github.com/graphql-hive/graphql-inspector/pull/2996)
  [`c4de5e6`](https://github.com/graphql-hive/graphql-inspector/commit/c4de5e6bdbd17ba2e019125cee335f52477cc48c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - URL endpoints are now fetched with
  `Content-Type: application/json` (replacing any `content-type` header already set, in any casing),
  so servers that only parse JSON request bodies (for example Rails/graphql-ruby) no longer reply
  with "No query string was present".

- [#2987](https://github.com/graphql-hive/graphql-inspector/pull/2987)
  [`6a147fc`](https://github.com/graphql-hive/graphql-inspector/commit/6a147fcb9670e4805544e78059bacf1f7678b798)
  Thanks [@eddeee888](https://github.com/eddeee888)! - `diff` no longer reports directive usages,
  such as `@deprecated`, as added or removed when one of the two schemas has no AST (for example, it
  was built from introspection). Those comparisons are skipped for the whole diff. When exactly one
  schema has an AST, the new optional `onWarning` option is called once with `{ message }`, which
  the CLI and GitHub Action print as a warning.

- Updated dependencies
  [[`6a147fc`](https://github.com/graphql-hive/graphql-inspector/commit/6a147fcb9670e4805544e78059bacf1f7678b798)]:
  - @graphql-inspector/core@8.1.0

## 6.2.4

### Patch Changes

- Updated dependencies
  [[`70745e6`](https://github.com/graphql-hive/graphql-inspector/commit/70745e66e20a3b741cb75e1143d3a9afb1dfd7a5)]:
  - @graphql-inspector/core@8.0.3

## 6.2.3

### Patch Changes

- Updated dependencies
  [[`a6f36e3`](https://github.com/graphql-hive/graphql-inspector/commit/a6f36e3e241eb73d69a983cdcafb24815d4febc9)]:
  - @graphql-inspector/core@8.0.2

## 6.2.2

### Patch Changes

- Updated dependencies
  [[`bc73368`](https://github.com/graphql-hive/graphql-inspector/commit/bc733682dc1e56df7cc8585e72f87790a4e2c145)]:
  - @graphql-inspector/commands@7.0.1

## 6.2.1

### Patch Changes

- [#2984](https://github.com/graphql-hive/graphql-inspector/pull/2984)
  [`c9235fb`](https://github.com/graphql-hive/graphql-inspector/commit/c9235fb820ca407affe63793a1a69586eab5fce1)
  Thanks [@cpruijsen](https://github.com/cpruijsen)! - Send check-run annotation batches to the
  GitHub Checks API sequentially instead of concurrently, avoiding `write EPIPE` crashes when a
  schema diff produces hundreds of annotations.
- Updated dependencies
  [[`1912c6b`](https://github.com/graphql-hive/graphql-inspector/commit/1912c6bac69f7e4df9b908b3abef23736f9f5038)]:
  - @graphql-inspector/core@8.0.1

## 6.2.0

### Minor Changes

- [#2977](https://github.com/graphql-hive/graphql-inspector/pull/2977)
  [`85eaca3`](https://github.com/graphql-hive/graphql-inspector/commit/85eaca3ab06b693b0850030ab77076d1bcc41d2f)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `breaking-changes`, `dangerous-changes`
  and `safe-changes` outputs, each a list of change messages. Add `create-action-check` input
  (enabled by default) to skip creating the GitHub check and its annotations, e.g. when a later step
  only consumes the outputs.

## 6.1.0

### Minor Changes

- [#2973](https://github.com/graphql-hive/graphql-inspector/pull/2973)
  [`d8b6c89`](https://github.com/graphql-hive/graphql-inspector/commit/d8b6c89496431cda13073381e48b76bd4ee0fb32)
  Thanks [@maxmelamed](https://github.com/maxmelamed)! - Adds an optional `annotation-level` input
  to filter inline GitHub Action annotations by minimum severity. Choose `dangerous` for breaking
  and dangerous changes or `breaking` for breaking changes only. The default `all` preserves all
  annotations. Filtering does not affect the check summary, change count, or conclusion.

## 6.0.0

### Major Changes

- [#2965](https://github.com/graphql-hive/graphql-inspector/pull/2965)
  [`f640d71`](https://github.com/graphql-hive/graphql-inspector/commit/f640d7126c7862b7ceeb88de6c17d8dd9df19397)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Add support for `graphql-js@17`.

  **BREAKING** Drop support for Node.js 20

  **BREAKING** Drop support for GraphQL 14 and 15

### Patch Changes

- Updated dependencies
  [[`f640d71`](https://github.com/graphql-hive/graphql-inspector/commit/f640d7126c7862b7ceeb88de6c17d8dd9df19397)]:
  - @graphql-inspector/commands@7.0.0
  - @graphql-inspector/core@8.0.0

## 5.0.21

### Patch Changes

- [#2957](https://github.com/graphql-hive/graphql-inspector/pull/2957)
  [`ea2e18d`](https://github.com/graphql-hive/graphql-inspector/commit/ea2e18d7a8e561c6f37b9f3c03af6dd0b48de004)
  Thanks [@wonda-tea-coffee](https://github.com/wonda-tea-coffee)! - Update GitHub Action runtime
  from `node20` to `node24`.

  GitHub Actions deprecated Node 20
  (https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/) and
  now runs `using: node20` actions on Node 24 by default. On Node 24, `globalThis.navigator` is a
  built-in read-only getter, so the legacy `global.navigator = { userAgent: 'node.js' }` assignment
  in the action bundle threw
  `TypeError: Cannot set property navigator of #<Object> which has only a getter` at startup,
  breaking every workflow that consumed this action.

  This release removes the obsolete `global.navigator` assignment (Node 24 provides
  `navigator.userAgent` natively), bumps `runs.using` to `node24` in `action.yml`, and regenerates
  the bundle. Workflows that pin this action will now execute on the Node 24 runtime.

## 5.0.20

### Patch Changes

- [#2918](https://github.com/graphql-hive/graphql-inspector/pull/2918)
  [`0957ceb`](https://github.com/graphql-hive/graphql-inspector/commit/0957cebbbb97afb43a5f9a093df3c1ec745544fa)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`js-yaml@4.1.1` ↗︎](https://www.npmjs.com/package/js-yaml/v/4.1.1) (from
    `4.1.0`, in `dependencies`)

- [#2939](https://github.com/graphql-hive/graphql-inspector/pull/2939)
  [`56663a0`](https://github.com/graphql-hive/graphql-inspector/commit/56663a0fdc4046d015e48d44bb53da54d1902ba1)
  Thanks [@jdolle](https://github.com/jdolle)! - dependencies updates:
  - Updated dependency [`js-yaml@4.1.1` ↗︎](https://www.npmjs.com/package/js-yaml/v/4.1.1) (from
    `4.1.0`, in `dependencies`)
- Updated dependencies
  [[`3b341d4`](https://github.com/graphql-hive/graphql-inspector/commit/3b341d44a4eb676919b3932ebeec1057aa09d633)]:
  - @graphql-inspector/core@7.1.3

## 5.0.19

### Patch Changes

- Updated dependencies
  [[`14b4410`](https://github.com/graphql-hive/graphql-inspector/commit/14b4410d68e71275f3468e764442e11618103a02)]:
  - @graphql-inspector/core@7.1.2

## 5.0.18

### Patch Changes

- Updated dependencies
  [[`4a37c05`](https://github.com/graphql-hive/graphql-inspector/commit/4a37c05a03e5c8755550a69e9fe23bd83b2cd0c9)]:
  - @graphql-inspector/core@7.1.1

## 5.0.17

### Patch Changes

- Updated dependencies
  [[`9bfc094`](https://github.com/graphql-hive/graphql-inspector/commit/9bfc094ab3e3529f6ed4e68ecd250d496b88e23e),
  [`9bfc094`](https://github.com/graphql-hive/graphql-inspector/commit/9bfc094ab3e3529f6ed4e68ecd250d496b88e23e)]:
  - @graphql-inspector/core@7.1.0

## 5.0.16

### Patch Changes

- Updated dependencies
  [[`74fcea7`](https://github.com/graphql-hive/graphql-inspector/commit/74fcea7ad01f72382a887033f4b3594b4f50e9c9)]:
  - @graphql-inspector/core@7.0.4

## 5.0.15

### Patch Changes

- Updated dependencies
  [[`088cd4f`](https://github.com/graphql-hive/graphql-inspector/commit/088cd4f584f30b96d82be0ffabdae097160c7f1c)]:
  - @graphql-inspector/core@7.0.3

## 5.0.14

### Patch Changes

- Updated dependencies
  [[`511afb5`](https://github.com/graphql-hive/graphql-inspector/commit/511afb548783aa58753617718d59c67b583458bb)]:
  - @graphql-inspector/core@7.0.2

## 5.0.13

### Patch Changes

- Updated dependencies
  [[`91b8450`](https://github.com/graphql-hive/graphql-inspector/commit/91b8450d9fd8176f948e1d759e07df04bf94c57f)]:
  - @graphql-inspector/core@7.0.1

## 5.0.12

### Patch Changes

- Updated dependencies
  [[`2fc8b25`](https://github.com/graphql-hive/graphql-inspector/commit/2fc8b254b425b63781b59c5913b7043a3f95c68a),
  [`ef13125`](https://github.com/graphql-hive/graphql-inspector/commit/ef131254cc4f33efa52e8e48b842cdbd35f50d00)]:
  - @graphql-inspector/commands@6.0.0
  - @graphql-inspector/core@7.0.0

## 5.0.11

### Patch Changes

- Updated dependencies
  [[`4f1e1c1`](https://github.com/graphql-hive/graphql-inspector/commit/4f1e1c1442c89adb244356333061df6ebb4156bb)]:
  - @graphql-inspector/core@6.4.1

## 5.0.10

### Patch Changes

- Updated dependencies
  [[`ad7e04b`](https://github.com/graphql-hive/graphql-inspector/commit/ad7e04b557256ec3cf9ac3a003d4d5e348c05bfa)]:
  - @graphql-inspector/core@6.4.0

## 5.0.9

### Patch Changes

- [#2636](https://github.com/graphql-hive/graphql-inspector/pull/2636)
  [`b87652f`](https://github.com/graphql-hive/graphql-inspector/commit/b87652fefdf0ef483bf19fab56866e6d290feb0a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency
    [`@actions/github@6.0.0` ↗︎](https://www.npmjs.com/package/@actions/github/v/6.0.0) (from
    `4.0.0`, in `dependencies`)

- [#2767](https://github.com/graphql-hive/graphql-inspector/pull/2767)
  [`71c5ef5`](https://github.com/graphql-hive/graphql-inspector/commit/71c5ef5a3e9a96833ddd134a219bf6a1ab0eedfe)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`probot@13.2.2` ↗︎](https://www.npmjs.com/package/probot/v/13.2.2) (from
    `12.3.3`, in `dependencies`)
- Updated dependencies
  [[`2d22d32`](https://github.com/graphql-hive/graphql-inspector/commit/2d22d32b2d24dbc8f922007fcecc339c38bdb9cb),
  [`416a9ce`](https://github.com/graphql-hive/graphql-inspector/commit/416a9ce9b44ba3859388dd625026067aba1f0a49)]:
  - @graphql-inspector/core@6.3.0

## 5.0.8

### Patch Changes

- Updated dependencies
  [[`5854b64`](https://github.com/kamilkisiela/graphql-inspector/commit/5854b64ca37e3aace4f831d28e8ce19e018bab99)]:
  - @graphql-inspector/core@6.2.1

## 5.0.7

### Patch Changes

- Updated dependencies
  [[`60d674d`](https://github.com/kamilkisiela/graphql-inspector/commit/60d674d1a72ed61cfc5ffbd44d46f87e54ddb858)]:
  - @graphql-inspector/core@6.2.0

## 5.0.6

### Patch Changes

- Updated dependencies
  [[`27edee1`](https://github.com/kamilkisiela/graphql-inspector/commit/27edee15d838856228855fb5e481149aa27b3de9),
  [`0e40ebd`](https://github.com/kamilkisiela/graphql-inspector/commit/0e40ebd046dafa2d4542b837c69ba221c73cf873),
  [`6e3ccc9`](https://github.com/kamilkisiela/graphql-inspector/commit/6e3ccc900c4589025e3b77079b828ea5a725a33b)]:
  - @graphql-inspector/core@6.1.0

## 5.0.5

### Patch Changes

- [#2675](https://github.com/kamilkisiela/graphql-inspector/pull/2675)
  [`7cf5b11`](https://github.com/kamilkisiela/graphql-inspector/commit/7cf5b110891f6d5a0630da9df7cf1ceeb66473ef)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`probot@12.3.3` ↗︎](https://www.npmjs.com/package/probot/v/12.3.3) (from
    `12.3.1`, in `dependencies`)

- [#2747](https://github.com/kamilkisiela/graphql-inspector/pull/2747)
  [`9c36138`](https://github.com/kamilkisiela/graphql-inspector/commit/9c3613806803343af8e3081ffc6fea243cea72b2)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency
    [`@actions/core@1.10.1` ↗︎](https://www.npmjs.com/package/@actions/core/v/1.10.1) (from
    `1.10.0`, in `dependencies`)
- Updated dependencies
  [[`9c36138`](https://github.com/kamilkisiela/graphql-inspector/commit/9c3613806803343af8e3081ffc6fea243cea72b2)]:
  - @graphql-inspector/core@6.0.1

## 5.0.4

### Patch Changes

- Updated dependencies
  [[`12a2208`](https://github.com/kamilkisiela/graphql-inspector/commit/12a2208748d3ef987400e298eb796e9139357a53)]:
  - @graphql-inspector/commands@5.0.4

## 5.0.3

### Patch Changes

- Updated dependencies
  [[`1600e72`](https://github.com/kamilkisiela/graphql-inspector/commit/1600e723a3bfb9941674d31b49da90e98463b20f)]:
  - @graphql-inspector/commands@5.0.3

## 5.0.2

### Patch Changes

- Updated dependencies
  [[`87b25d3`](https://github.com/kamilkisiela/graphql-inspector/commit/87b25d32b298efb91213f593ea3fd98f9f4992c4)]:
  - @graphql-inspector/commands@5.0.2

## 5.0.1

### Patch Changes

- Updated dependencies
  [[`087d3ec`](https://github.com/kamilkisiela/graphql-inspector/commit/087d3ec2056812ee3682e8398d3d255bd7255f5f)]:
  - @graphql-inspector/commands@5.0.1

## 5.0.0

### Major Changes

- [#2719](https://github.com/kamilkisiela/graphql-inspector/pull/2719)
  [`50874f2`](https://github.com/kamilkisiela/graphql-inspector/commit/50874f2d35d0d5ffda133bb35bb7ce0f8cdb64c3)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Upgrade the Node version from 16 to 18, as
  the minimum required version is now 18. Additionally, ensure that GraphQL Yoga is upgraded to
  version 5.

### Patch Changes

- Updated dependencies
  [[`50874f2`](https://github.com/kamilkisiela/graphql-inspector/commit/50874f2d35d0d5ffda133bb35bb7ce0f8cdb64c3)]:
  - @graphql-inspector/commands@5.0.0
  - @graphql-inspector/core@6.0.0

## 4.0.4

### Patch Changes

- Updated dependencies
  [[`831703cc`](https://github.com/kamilkisiela/graphql-inspector/commit/831703cc503bb91972776fb888db60911da3eb99),
  [`06581e0d`](https://github.com/kamilkisiela/graphql-inspector/commit/06581e0d0e992f09c5f321adb73a30fe9b378f34)]:
  - @graphql-inspector/core@5.1.0

## 4.0.3

### Patch Changes

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.6.2` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.2) (from
    `2.6.0`, in `dependencies`)

- [#2643](https://github.com/kamilkisiela/graphql-inspector/pull/2643)
  [`27b5598e`](https://github.com/kamilkisiela/graphql-inspector/commit/27b5598e935449e2753c95db9b42fe777e5377ed)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Added dependency [`dataloader@2.2.2` ↗︎](https://www.npmjs.com/package/dataloader/v/2.2.2) (to
    `dependencies`)

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Patch update - dependencies

- Updated dependencies
  [[`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)]:
  - @graphql-inspector/commands@4.0.3
  - @graphql-inspector/core@5.0.2

## 4.0.2

### Patch Changes

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`probot@12.3.1` ↗︎](https://www.npmjs.com/package/probot/v/12.3.1) (from
    `12.3.0`, in `dependencies`)
  - Updated dependency [`tslib@2.6.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.0) (from
    `2.5.3`, in `dependencies`)

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies for all packages.

- Updated dependencies
  [[`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)]:
  - @graphql-inspector/commands@4.0.2
  - @graphql-inspector/core@5.0.1
  - @graphql-inspector/github@4.0.1

## 4.0.1

### Patch Changes

- Updated dependencies
  [[`e448617f`](https://github.com/kamilkisiela/graphql-inspector/commit/e448617fdd60b89bac9ecde7db59cf5e4ce39d22),
  [`733fec4a`](https://github.com/kamilkisiela/graphql-inspector/commit/733fec4a7ea56da379e56b57e3eaa26c05dc9db5)]:
  - @graphql-inspector/commands@4.0.1

## 4.0.0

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
- Updated dependencies
  [[`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`f4b2b1dd`](https://github.com/kamilkisiela/graphql-inspector/commit/f4b2b1dd680b1520b75704f9c384fd0b248a88be),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`cc303a99`](https://github.com/kamilkisiela/graphql-inspector/commit/cc303a99829c6fbe7800a7259a69ef8e04e88c8b)]:
  - @graphql-inspector/commands@4.0.0
  - @graphql-inspector/core@5.0.0
  - @graphql-inspector/github@4.0.0

## 3.4.18

### Patch Changes

- Updated dependencies
  [[`ccfecba2`](https://github.com/kamilkisiela/graphql-inspector/commit/ccfecba2ca619fb10bfbc5f69e4ad1952b3ea9cc),
  [`a48aaedd`](https://github.com/kamilkisiela/graphql-inspector/commit/a48aaeddfd24794122472ec380d4e7cace100f62)]:
  - @graphql-inspector/commands@3.4.8
  - @graphql-inspector/github@3.4.16

## 3.4.17

### Patch Changes

- Updated dependencies
  [[`792fd73f`](https://github.com/kamilkisiela/graphql-inspector/commit/792fd73f91eea2fa87b60f53ae293287712653b1)]:
  - @graphql-inspector/github@3.4.15
  - @graphql-inspector/commands@3.4.7

## 3.4.16

### Patch Changes

- Updated dependencies
  [[`1b1b954c`](https://github.com/kamilkisiela/graphql-inspector/commit/1b1b954ca7b67a86f4eeef82737559e09fff09c1)]:
  - @graphql-inspector/core@4.2.2
  - @graphql-inspector/github@3.4.14

## 3.4.15

### Patch Changes

- Updated dependencies
  [[`53dae663`](https://github.com/kamilkisiela/graphql-inspector/commit/53dae6636ef99d35ba2d4606b5000580983c9230)]:
  - @graphql-inspector/core@4.2.1
  - @graphql-inspector/github@3.4.13

## 3.4.14

### Patch Changes

- Updated dependencies
  [[`1180f761`](https://github.com/kamilkisiela/graphql-inspector/commit/1180f7614f2cf8c68410be07e1a7615c8bb83625)]:
  - @graphql-inspector/core@4.2.0
  - @graphql-inspector/github@3.4.12

## 3.4.13

### Patch Changes

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`probot@12.3.0` ↗︎](https://www.npmjs.com/package/probot/v/12.3.0) (from
    `11.4.1`, in `dependencies`)

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies

- Updated dependencies
  [[`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`2b348909`](https://github.com/kamilkisiela/graphql-inspector/commit/2b348909abfe41a2fc45555d37c7e6f3d94e94b7),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`2b348909`](https://github.com/kamilkisiela/graphql-inspector/commit/2b348909abfe41a2fc45555d37c7e6f3d94e94b7),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)]:
  - @graphql-inspector/commands@3.4.6
  - @graphql-inspector/core@4.1.1
  - @graphql-inspector/github@3.4.11

## 3.4.12

### Patch Changes

- Updated dependencies
  [[`3184249b`](https://github.com/kamilkisiela/graphql-inspector/commit/3184249bc3a912ca04e934efd0fb5b978eb95ce7),
  [`3184249b`](https://github.com/kamilkisiela/graphql-inspector/commit/3184249bc3a912ca04e934efd0fb5b978eb95ce7),
  [`3184249b`](https://github.com/kamilkisiela/graphql-inspector/commit/3184249bc3a912ca04e934efd0fb5b978eb95ce7)]:
  - @graphql-inspector/core@4.1.0
  - @graphql-inspector/github@3.4.10

## 3.4.11

### Patch Changes

- [#2433](https://github.com/kamilkisiela/graphql-inspector/pull/2433)
  [`296b75bf`](https://github.com/kamilkisiela/graphql-inspector/commit/296b75bfcc3666e248c535205f32a752b8170720)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix `bin` for entry file

## 3.4.10

### Patch Changes

- [#2429](https://github.com/kamilkisiela/graphql-inspector/pull/2429)
  [`5dceaf22`](https://github.com/kamilkisiela/graphql-inspector/commit/5dceaf220cba479fe88263fa499139b58941a4e0)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix "bin" in the package.json

## 3.4.9

### Patch Changes

- [#2419](https://github.com/kamilkisiela/graphql-inspector/pull/2419)
  [`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update `bob` version -> change the way we
  build the packages (Dist folder build now esm and cjs versions)
- Updated dependencies
  [[`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)]:
  - @graphql-inspector/commands@3.4.5
  - @graphql-inspector/github@3.4.9
  - @graphql-inspector/core@4.0.3

## 3.4.8

### Patch Changes

- [#2412](https://github.com/kamilkisiela/graphql-inspector/pull/2412)
  [`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)
  Thanks [@dotansimha](https://github.com/dotansimha)! - Bump all packages to fix issues with
  previous release

- Updated dependencies
  [[`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)]:
  - @graphql-inspector/commands@3.4.4
  - @graphql-inspector/core@4.0.2
  - @graphql-inspector/github@3.4.8

## 3.4.7

### Patch Changes

- Updated dependencies
  [[`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8)]:
  - @graphql-inspector/commands@3.4.3
  - @graphql-inspector/core@4.0.1
  - @graphql-inspector/github@3.4.7

## 3.4.6

### Patch Changes

- [#2349](https://github.com/kamilkisiela/graphql-inspector/pull/2349)
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency
    [`@graphql-inspector/commands@3.4.1` ↗︎](https://www.npmjs.com/package/@graphql-inspector/commands/v/3.4.1)
    (from `3.4.0`, in `dependencies`)
  - Updated dependency [`tslib@2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `^2.0.0`, in `dependencies`)
- Updated dependencies
  [[`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`c55aa0c4`](https://github.com/kamilkisiela/graphql-inspector/commit/c55aa0c41f37c6cfc88eb9dae36505f4f335b6f0)]:
  - @graphql-inspector/commands@3.4.2
  - @graphql-inspector/github@3.4.6

## 3.4.5

### Patch Changes

- Updated dependencies
  [[`b17ee0a3`](https://github.com/kamilkisiela/graphql-inspector/commit/b17ee0a380a7153bf4c0a1a23e5a725726e51d0f)]:
  - @graphql-inspector/core@4.0.0
  - @graphql-inspector/github@3.4.5

## 3.4.4

### Patch Changes

- Updated dependencies
  [[`cadd5b50`](https://github.com/kamilkisiela/graphql-inspector/commit/cadd5b501c293eb443d031d097e30b0c109d895c),
  [`8f353c10`](https://github.com/kamilkisiela/graphql-inspector/commit/8f353c10e95651d47649b2a30e7ced69d4248ae6)]:
  - @graphql-inspector/github@3.4.4

## 3.4.3

### Patch Changes

- [#2158](https://github.com/kamilkisiela/graphql-inspector/pull/2158)
  [`323c1206`](https://github.com/kamilkisiela/graphql-inspector/commit/323c1206782ffc209f0c007a57cbf240c07c92f3)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency
    [`@actions/core@1.9.1` ↗︎](https://www.npmjs.com/package/@actions/core/v/1.9.1) (from `1.5.0`,
    in `dependencies`)

- [#2297](https://github.com/kamilkisiela/graphql-inspector/pull/2297)
  [`f5ae9dea`](https://github.com/kamilkisiela/graphql-inspector/commit/f5ae9dea850871694ef858c59adee1254078840b)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`probot@11.4.1` ↗︎](https://www.npmjs.com/package/probot/v/11.4.1) (from
    `11.3.0`, in `dependencies`)

- [#2301](https://github.com/kamilkisiela/graphql-inspector/pull/2301)
  [`b940baa5`](https://github.com/kamilkisiela/graphql-inspector/commit/b940baa57c57b60ca135572b378954a8e58dfe50)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@actions/core@1.10.0` ↗︎](https://www.npmjs.com/package/@actions/core/v/1.10.0) (from
    `1.9.1`, in `dependencies`)
- Updated dependencies
  [[`dd840130`](https://github.com/kamilkisiela/graphql-inspector/commit/dd8401300512497adb4301e1f2004865941b132f),
  [`5147c450`](https://github.com/kamilkisiela/graphql-inspector/commit/5147c4501f75a99092c5e0799cc2cdeb9e77485d)]:
  - @graphql-inspector/core@3.5.1
  - @graphql-inspector/github@3.4.3

## 3.4.2

### Patch Changes

- Updated dependencies
  [[`cdf4c13a`](https://github.com/kamilkisiela/graphql-inspector/commit/cdf4c13a132393716fd68a7b14d19b65b531d382)]:
  - @graphql-inspector/github@3.4.2

## 3.4.1

### Patch Changes

- Updated dependencies
  [[`ca29cdd1`](https://github.com/kamilkisiela/graphql-inspector/commit/ca29cdd11287c44480f1f06d8577f4f1ee1a5d96)]:
  - @graphql-inspector/core@3.5.0
  - @graphql-inspector/github@3.4.1
