# @graphql-inspector/cli

## 8.0.1

### Patch Changes

- [#3027](https://github.com/graphql-hive/graphql-inspector/pull/3027)
  [`d1ced43`](https://github.com/graphql-hive/graphql-inspector/commit/d1ced434333774d052a4ebe270fc427259aa8e6e)
  Thanks [@jdolle](https://github.com/jdolle)! - Update dependencies to patched versions to resolve
  security advisories. No major versions changed.

  - `@graphql-inspector/action`: `js-yaml` `^4.3.2` (from `^4.1.1`), `@actions/core` `^1.11.1` (from
    `^1.10.1`) and `@actions/github` `^6.0.1` (from `^6.0.0`). `@actions/github@6.0.0` used `undici`
    without declaring it as a dependency, so the version it loaded depended on how the package
    manager hoisted it; `6.0.1` declares it.
  - `@graphql-inspector/cli`: `@babel/core` `^7.29.6` (from `^7.26.10`).

## 8.0.0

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

- Updated dependencies
  [[`0df276c`](https://github.com/graphql-hive/graphql-inspector/commit/0df276ce544dc20a001aa80809d0735d9e91756a)]:
  - @graphql-inspector/audit-command@7.0.0
  - @graphql-inspector/code-loader@7.0.0
  - @graphql-inspector/commands@8.0.0
  - @graphql-inspector/config@6.0.0
  - @graphql-inspector/coverage-command@8.0.0
  - @graphql-inspector/diff-command@8.0.0
  - @graphql-inspector/docs-command@7.0.0
  - @graphql-inspector/git-loader@7.0.0
  - @graphql-inspector/github-loader@7.0.0
  - @graphql-inspector/graphql-loader@7.0.0
  - @graphql-inspector/introspect-command@7.0.0
  - @graphql-inspector/json-loader@7.0.0
  - @graphql-inspector/loaders@6.0.0
  - @graphql-inspector/serve-command@7.0.0
  - @graphql-inspector/similar-command@7.0.0
  - @graphql-inspector/url-loader@7.0.0
  - @graphql-inspector/validate-command@7.0.0

## 7.0.11

### Patch Changes

- [#3013](https://github.com/graphql-hive/graphql-inspector/pull/3013)
  [`eaf325b`](https://github.com/graphql-hive/graphql-inspector/commit/eaf325b0d2831d29b154d1c61344e12c8e66540c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix the Docker image crashing on startup with
  a missing `code-loader` module. The CLI now imports its loaders and commands statically instead of
  resolving them by name at runtime, so they are always bundled and found regardless of the package
  manager's `node_modules` layout.

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.11
  - @graphql-inspector/coverage-command@7.0.11
  - @graphql-inspector/diff-command@7.0.11
  - @graphql-inspector/introspect-command@6.0.11
  - @graphql-inspector/similar-command@6.0.11
  - @graphql-inspector/validate-command@6.0.11

## 7.0.10

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.10
  - @graphql-inspector/coverage-command@7.0.10
  - @graphql-inspector/diff-command@7.0.10
  - @graphql-inspector/introspect-command@6.0.10
  - @graphql-inspector/similar-command@6.0.10
  - @graphql-inspector/validate-command@6.0.10

## 7.0.9

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.9
  - @graphql-inspector/coverage-command@7.0.9
  - @graphql-inspector/diff-command@7.0.9
  - @graphql-inspector/introspect-command@6.0.9
  - @graphql-inspector/similar-command@6.0.9
  - @graphql-inspector/validate-command@6.0.9

## 7.0.8

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.8
  - @graphql-inspector/coverage-command@7.0.8
  - @graphql-inspector/diff-command@7.0.8
  - @graphql-inspector/introspect-command@6.0.8
  - @graphql-inspector/similar-command@6.0.8
  - @graphql-inspector/validate-command@6.0.8

## 7.0.7

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.7
  - @graphql-inspector/coverage-command@7.0.7
  - @graphql-inspector/diff-command@7.0.7
  - @graphql-inspector/introspect-command@6.0.7
  - @graphql-inspector/similar-command@6.0.7
  - @graphql-inspector/validate-command@6.0.7

## 7.0.6

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.6
  - @graphql-inspector/coverage-command@7.0.6
  - @graphql-inspector/diff-command@7.0.6
  - @graphql-inspector/introspect-command@6.0.6
  - @graphql-inspector/similar-command@6.0.6
  - @graphql-inspector/validate-command@6.0.6

## 7.0.5

### Patch Changes

- Updated dependencies
  [[`6a147fc`](https://github.com/graphql-hive/graphql-inspector/commit/6a147fcb9670e4805544e78059bacf1f7678b798)]:
  - @graphql-inspector/diff-command@7.0.5
  - @graphql-inspector/audit-command@6.0.5
  - @graphql-inspector/coverage-command@7.0.5
  - @graphql-inspector/introspect-command@6.0.5
  - @graphql-inspector/similar-command@6.0.5
  - @graphql-inspector/validate-command@6.0.5

## 7.0.4

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.4
  - @graphql-inspector/coverage-command@7.0.4
  - @graphql-inspector/diff-command@7.0.4
  - @graphql-inspector/introspect-command@6.0.4
  - @graphql-inspector/similar-command@6.0.4
  - @graphql-inspector/validate-command@6.0.4

## 7.0.3

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.3
  - @graphql-inspector/coverage-command@7.0.3
  - @graphql-inspector/diff-command@7.0.3
  - @graphql-inspector/introspect-command@6.0.3
  - @graphql-inspector/similar-command@6.0.3
  - @graphql-inspector/validate-command@6.0.3

## 7.0.2

### Patch Changes

- Updated dependencies
  [[`bc73368`](https://github.com/graphql-hive/graphql-inspector/commit/bc733682dc1e56df7cc8585e72f87790a4e2c145)]:
  - @graphql-inspector/commands@7.0.1
  - @graphql-inspector/audit-command@6.0.2
  - @graphql-inspector/coverage-command@7.0.2
  - @graphql-inspector/diff-command@7.0.2
  - @graphql-inspector/docs-command@6.0.1
  - @graphql-inspector/introspect-command@6.0.2
  - @graphql-inspector/serve-command@6.0.1
  - @graphql-inspector/similar-command@6.0.2
  - @graphql-inspector/validate-command@6.0.2

## 7.0.1

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@6.0.1
  - @graphql-inspector/coverage-command@7.0.1
  - @graphql-inspector/diff-command@7.0.1
  - @graphql-inspector/introspect-command@6.0.1
  - @graphql-inspector/similar-command@6.0.1
  - @graphql-inspector/validate-command@6.0.1

## 7.0.0

### Major Changes

- [#2965](https://github.com/graphql-hive/graphql-inspector/pull/2965)
  [`f640d71`](https://github.com/graphql-hive/graphql-inspector/commit/f640d7126c7862b7ceeb88de6c17d8dd9df19397)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Add support for `graphql-js@17`.

  **BREAKING** Drop support for Node.js 20

  **BREAKING** Drop support for GraphQL 14 and 15

### Patch Changes

- Updated dependencies
  [[`f640d71`](https://github.com/graphql-hive/graphql-inspector/commit/f640d7126c7862b7ceeb88de6c17d8dd9df19397)]:
  - @graphql-inspector/introspect-command@6.0.0
  - @graphql-inspector/commands@7.0.0
  - @graphql-inspector/coverage-command@7.0.0
  - @graphql-inspector/validate-command@6.0.0
  - @graphql-inspector/similar-command@6.0.0
  - @graphql-inspector/graphql-loader@6.0.0
  - @graphql-inspector/loaders@5.0.0
  - @graphql-inspector/audit-command@6.0.0
  - @graphql-inspector/serve-command@6.0.0
  - @graphql-inspector/github-loader@6.0.0
  - @graphql-inspector/diff-command@7.0.0
  - @graphql-inspector/docs-command@6.0.0
  - @graphql-inspector/code-loader@6.0.0
  - @graphql-inspector/json-loader@6.0.0
  - @graphql-inspector/git-loader@6.0.0
  - @graphql-inspector/url-loader@6.0.0
  - @graphql-inspector/config@5.0.0

## 6.0.8

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.20
  - @graphql-inspector/coverage-command@6.1.14
  - @graphql-inspector/diff-command@6.0.8
  - @graphql-inspector/introspect-command@5.0.20
  - @graphql-inspector/similar-command@5.0.20
  - @graphql-inspector/validate-command@5.0.20

## 6.0.7

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.19
  - @graphql-inspector/coverage-command@6.1.13
  - @graphql-inspector/diff-command@6.0.7
  - @graphql-inspector/introspect-command@5.0.19
  - @graphql-inspector/similar-command@5.0.19
  - @graphql-inspector/validate-command@5.0.19

## 6.0.6

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.18
  - @graphql-inspector/coverage-command@6.1.12
  - @graphql-inspector/diff-command@6.0.6
  - @graphql-inspector/introspect-command@5.0.18
  - @graphql-inspector/similar-command@5.0.18
  - @graphql-inspector/validate-command@5.0.18

## 6.0.5

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.17
  - @graphql-inspector/coverage-command@6.1.11
  - @graphql-inspector/diff-command@6.0.5
  - @graphql-inspector/introspect-command@5.0.17
  - @graphql-inspector/similar-command@5.0.17
  - @graphql-inspector/validate-command@5.0.17

## 6.0.4

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.16
  - @graphql-inspector/coverage-command@6.1.10
  - @graphql-inspector/diff-command@6.0.4
  - @graphql-inspector/introspect-command@5.0.16
  - @graphql-inspector/similar-command@5.0.16
  - @graphql-inspector/validate-command@5.0.16

## 6.0.3

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.15
  - @graphql-inspector/coverage-command@6.1.9
  - @graphql-inspector/diff-command@6.0.3
  - @graphql-inspector/introspect-command@5.0.15
  - @graphql-inspector/similar-command@5.0.15
  - @graphql-inspector/validate-command@5.0.15

## 6.0.2

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.14
  - @graphql-inspector/coverage-command@6.1.8
  - @graphql-inspector/diff-command@6.0.2
  - @graphql-inspector/introspect-command@5.0.14
  - @graphql-inspector/similar-command@5.0.14
  - @graphql-inspector/validate-command@5.0.14

## 6.0.1

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.13
  - @graphql-inspector/coverage-command@6.1.7
  - @graphql-inspector/diff-command@6.0.1
  - @graphql-inspector/introspect-command@5.0.13
  - @graphql-inspector/similar-command@5.0.13
  - @graphql-inspector/validate-command@5.0.13

## 6.0.0

### Major Changes

- [#2913](https://github.com/graphql-hive/graphql-inspector/pull/2913)
  [`cf9c40c`](https://github.com/graphql-hive/graphql-inspector/commit/cf9c40c7a105ebf0b910bc5f0cb8b18f0f15b79b)
  Thanks [@jdolle](https://github.com/jdolle)! - major upgrade to diff command which modifies paths,
  severity levels, and adds support for directives. See changelog for diff-command package for more
  insights.

### Minor Changes

- [#2900](https://github.com/graphql-hive/graphql-inspector/pull/2900)
  [`2fc8b25`](https://github.com/graphql-hive/graphql-inspector/commit/2fc8b254b425b63781b59c5913b7043a3f95c68a)
  Thanks [@emileriksson](https://github.com/emileriksson)! - Apollo Federation v2 support.
  Introduced built-in Federation v2 directives and a new CLI flag --federationV2 to enable
  processing schemas that use them.

### Patch Changes

- Updated dependencies
  [[`2fc8b25`](https://github.com/graphql-hive/graphql-inspector/commit/2fc8b254b425b63781b59c5913b7043a3f95c68a),
  [`ef13125`](https://github.com/graphql-hive/graphql-inspector/commit/ef131254cc4f33efa52e8e48b842cdbd35f50d00),
  [`6a8add5`](https://github.com/graphql-hive/graphql-inspector/commit/6a8add530e66e3751d692c6b970a78a5e211dcdd)]:
  - @graphql-inspector/commands@6.0.0
  - @graphql-inspector/loaders@4.1.0
  - @graphql-inspector/diff-command@6.0.0
  - @graphql-inspector/audit-command@5.0.12
  - @graphql-inspector/coverage-command@6.1.6
  - @graphql-inspector/docs-command@5.0.5
  - @graphql-inspector/introspect-command@5.0.12
  - @graphql-inspector/serve-command@5.0.7
  - @graphql-inspector/similar-command@5.0.12
  - @graphql-inspector/validate-command@5.0.12

## 5.0.11

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.11
  - @graphql-inspector/coverage-command@6.1.5
  - @graphql-inspector/diff-command@5.0.11
  - @graphql-inspector/introspect-command@5.0.11
  - @graphql-inspector/similar-command@5.0.11
  - @graphql-inspector/validate-command@5.0.11

## 5.0.10

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.10
  - @graphql-inspector/coverage-command@6.1.4
  - @graphql-inspector/diff-command@5.0.10
  - @graphql-inspector/introspect-command@5.0.10
  - @graphql-inspector/similar-command@5.0.10
  - @graphql-inspector/validate-command@5.0.10

## 5.0.9

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.9
  - @graphql-inspector/coverage-command@6.1.3
  - @graphql-inspector/diff-command@5.0.9
  - @graphql-inspector/introspect-command@5.0.9
  - @graphql-inspector/similar-command@5.0.9
  - @graphql-inspector/validate-command@5.0.9

## 5.0.8

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@5.0.8
  - @graphql-inspector/coverage-command@6.1.2
  - @graphql-inspector/diff-command@5.0.8
  - @graphql-inspector/introspect-command@5.0.8
  - @graphql-inspector/similar-command@5.0.8
  - @graphql-inspector/validate-command@5.0.8

## 5.0.7

### Patch Changes

- Updated dependencies
  [[`eba0184`](https://github.com/kamilkisiela/graphql-inspector/commit/eba01849686f6e2f86e4767c36ed397638d869c5)]:
  - @graphql-inspector/serve-command@5.0.6
  - @graphql-inspector/audit-command@5.0.7
  - @graphql-inspector/coverage-command@6.1.1
  - @graphql-inspector/diff-command@5.0.7
  - @graphql-inspector/introspect-command@5.0.7
  - @graphql-inspector/similar-command@5.0.7
  - @graphql-inspector/validate-command@5.0.7

## 5.0.6

### Patch Changes

- Updated dependencies
  [[`8df7cd6`](https://github.com/kamilkisiela/graphql-inspector/commit/8df7cd6969c28d1c15eccc1231fd67983db0cded),
  [`8df7cd6`](https://github.com/kamilkisiela/graphql-inspector/commit/8df7cd6969c28d1c15eccc1231fd67983db0cded),
  [`8df7cd6`](https://github.com/kamilkisiela/graphql-inspector/commit/8df7cd6969c28d1c15eccc1231fd67983db0cded),
  [`8df7cd6`](https://github.com/kamilkisiela/graphql-inspector/commit/8df7cd6969c28d1c15eccc1231fd67983db0cded),
  [`0e40ebd`](https://github.com/kamilkisiela/graphql-inspector/commit/0e40ebd046dafa2d4542b837c69ba221c73cf873)]:
  - @graphql-inspector/audit-command@5.0.6
  - @graphql-inspector/coverage-command@6.1.0
  - @graphql-inspector/loaders@4.0.5
  - @graphql-inspector/validate-command@5.0.6
  - @graphql-inspector/diff-command@5.0.6
  - @graphql-inspector/introspect-command@5.0.6
  - @graphql-inspector/similar-command@5.0.6

## 5.0.5

### Patch Changes

- [#2747](https://github.com/kamilkisiela/graphql-inspector/pull/2747)
  [`9c36138`](https://github.com/kamilkisiela/graphql-inspector/commit/9c3613806803343af8e3081ffc6fea243cea72b2)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency
    [`@babel/core@7.24.6` ↗︎](https://www.npmjs.com/package/@babel/core/v/7.24.6) (from `7.22.9`,
    in `dependencies`)
- Updated dependencies
  [[`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`9c36138`](https://github.com/kamilkisiela/graphql-inspector/commit/9c3613806803343af8e3081ffc6fea243cea72b2),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108)]:
  - @graphql-inspector/audit-command@5.0.5
  - @graphql-inspector/code-loader@5.0.1
  - @graphql-inspector/coverage-command@6.0.5
  - @graphql-inspector/git-loader@5.0.1
  - @graphql-inspector/github-loader@5.0.1
  - @graphql-inspector/graphql-loader@5.0.1
  - @graphql-inspector/json-loader@5.0.1
  - @graphql-inspector/loaders@4.0.4
  - @graphql-inspector/serve-command@5.0.5
  - @graphql-inspector/url-loader@5.0.1
  - @graphql-inspector/validate-command@5.0.5
  - @graphql-inspector/diff-command@5.0.5
  - @graphql-inspector/introspect-command@5.0.5
  - @graphql-inspector/similar-command@5.0.5

## 5.0.4

### Patch Changes

- Updated dependencies
  [[`12a2208`](https://github.com/kamilkisiela/graphql-inspector/commit/12a2208748d3ef987400e298eb796e9139357a53)]:
  - @graphql-inspector/commands@5.0.4
  - @graphql-inspector/audit-command@5.0.4
  - @graphql-inspector/coverage-command@6.0.4
  - @graphql-inspector/diff-command@5.0.4
  - @graphql-inspector/docs-command@5.0.4
  - @graphql-inspector/introspect-command@5.0.4
  - @graphql-inspector/serve-command@5.0.4
  - @graphql-inspector/similar-command@5.0.4
  - @graphql-inspector/validate-command@5.0.4

## 5.0.3

### Patch Changes

- Updated dependencies
  [[`1600e72`](https://github.com/kamilkisiela/graphql-inspector/commit/1600e723a3bfb9941674d31b49da90e98463b20f),
  [`1600e72`](https://github.com/kamilkisiela/graphql-inspector/commit/1600e723a3bfb9941674d31b49da90e98463b20f)]:
  - @graphql-inspector/commands@5.0.3
  - @graphql-inspector/loaders@4.0.4
  - @graphql-inspector/audit-command@5.0.3
  - @graphql-inspector/coverage-command@6.0.3
  - @graphql-inspector/diff-command@5.0.3
  - @graphql-inspector/docs-command@5.0.3
  - @graphql-inspector/introspect-command@5.0.3
  - @graphql-inspector/serve-command@5.0.3
  - @graphql-inspector/similar-command@5.0.3
  - @graphql-inspector/validate-command@5.0.3

## 5.0.2

### Patch Changes

- Updated dependencies
  [[`87b25d3`](https://github.com/kamilkisiela/graphql-inspector/commit/87b25d32b298efb91213f593ea3fd98f9f4992c4),
  [`87b25d3`](https://github.com/kamilkisiela/graphql-inspector/commit/87b25d32b298efb91213f593ea3fd98f9f4992c4)]:
  - @graphql-inspector/commands@5.0.2
  - @graphql-inspector/loaders@4.0.4
  - @graphql-inspector/audit-command@5.0.2
  - @graphql-inspector/coverage-command@6.0.2
  - @graphql-inspector/diff-command@5.0.2
  - @graphql-inspector/docs-command@5.0.2
  - @graphql-inspector/introspect-command@5.0.2
  - @graphql-inspector/serve-command@5.0.2
  - @graphql-inspector/similar-command@5.0.2
  - @graphql-inspector/validate-command@5.0.2

## 5.0.1

### Patch Changes

- Updated dependencies
  [[`087d3ec`](https://github.com/kamilkisiela/graphql-inspector/commit/087d3ec2056812ee3682e8398d3d255bd7255f5f),
  [`087d3ec`](https://github.com/kamilkisiela/graphql-inspector/commit/087d3ec2056812ee3682e8398d3d255bd7255f5f),
  [`087d3ec`](https://github.com/kamilkisiela/graphql-inspector/commit/087d3ec2056812ee3682e8398d3d255bd7255f5f)]:
  - @graphql-inspector/commands@5.0.1
  - @graphql-inspector/loaders@5.0.1
  - @graphql-inspector/config@5.0.1
  - @graphql-inspector/audit-command@5.0.1
  - @graphql-inspector/coverage-command@6.0.1
  - @graphql-inspector/diff-command@5.0.1
  - @graphql-inspector/docs-command@5.0.1
  - @graphql-inspector/introspect-command@5.0.1
  - @graphql-inspector/serve-command@5.0.1
  - @graphql-inspector/similar-command@5.0.1
  - @graphql-inspector/validate-command@5.0.1

## 5.0.0

### Major Changes

- [#2719](https://github.com/kamilkisiela/graphql-inspector/pull/2719)
  [`50874f2`](https://github.com/kamilkisiela/graphql-inspector/commit/50874f2d35d0d5ffda133bb35bb7ce0f8cdb64c3)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Upgrade the Node version from 16 to 18, as
  the minimum required version is now 18. Additionally, ensure that GraphQL Yoga is upgraded to
  version 5.

### Patch Changes

- Updated dependencies
  [[`50874f2`](https://github.com/kamilkisiela/graphql-inspector/commit/50874f2d35d0d5ffda133bb35bb7ce0f8cdb64c3),
  [`50874f2`](https://github.com/kamilkisiela/graphql-inspector/commit/50874f2d35d0d5ffda133bb35bb7ce0f8cdb64c3)]:
  - @graphql-inspector/serve-command@5.0.0
  - @graphql-inspector/introspect-command@5.0.0
  - @graphql-inspector/commands@5.0.0
  - @graphql-inspector/coverage-command@6.0.0
  - @graphql-inspector/validate-command@5.0.0
  - @graphql-inspector/similar-command@5.0.0
  - @graphql-inspector/graphql-loader@5.0.0
  - @graphql-inspector/loaders@5.0.0
  - @graphql-inspector/audit-command@5.0.0
  - @graphql-inspector/github-loader@5.0.0
  - @graphql-inspector/diff-command@5.0.0
  - @graphql-inspector/docs-command@5.0.0
  - @graphql-inspector/code-loader@5.0.0
  - @graphql-inspector/json-loader@5.0.0
  - @graphql-inspector/git-loader@5.0.0
  - @graphql-inspector/url-loader@5.0.0
  - @graphql-inspector/config@5.0.0

## 4.0.4

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@4.0.4
  - @graphql-inspector/coverage-command@5.0.4
  - @graphql-inspector/diff-command@4.0.4
  - @graphql-inspector/introspect-command@4.0.4
  - @graphql-inspector/similar-command@4.0.4
  - @graphql-inspector/validate-command@4.0.4

## 4.0.3

### Patch Changes

- [#2574](https://github.com/kamilkisiela/graphql-inspector/pull/2574)
  [`fe57a355`](https://github.com/kamilkisiela/graphql-inspector/commit/fe57a355b8f629dc26aaa48ea333c6702ff7a8c2)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency
    [`@babel/core@7.22.9` ↗︎](https://www.npmjs.com/package/@babel/core/v/7.22.9) (from `7.22.8`,
    in `dependencies`)

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.6.2` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.2) (from
    `2.6.0`, in `dependencies`)

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Patch update - dependencies

- Updated dependencies
  [[`196070f5`](https://github.com/kamilkisiela/graphql-inspector/commit/196070f5069948701d0a23c94a7aee82217f3528),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`196070f5`](https://github.com/kamilkisiela/graphql-inspector/commit/196070f5069948701d0a23c94a7aee82217f3528),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`196070f5`](https://github.com/kamilkisiela/graphql-inspector/commit/196070f5069948701d0a23c94a7aee82217f3528),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`196070f5`](https://github.com/kamilkisiela/graphql-inspector/commit/196070f5069948701d0a23c94a7aee82217f3528),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)]:
  - @graphql-inspector/audit-command@4.0.3
  - @graphql-inspector/code-loader@4.0.2
  - @graphql-inspector/commands@4.0.3
  - @graphql-inspector/config@4.0.2
  - @graphql-inspector/coverage-command@5.0.3
  - @graphql-inspector/diff-command@4.0.3
  - @graphql-inspector/docs-command@4.0.3
  - @graphql-inspector/git-loader@4.0.2
  - @graphql-inspector/graphql-loader@4.0.2
  - @graphql-inspector/introspect-command@4.0.3
  - @graphql-inspector/json-loader@4.0.2
  - @graphql-inspector/loaders@4.0.3
  - @graphql-inspector/serve-command@4.0.3
  - @graphql-inspector/similar-command@4.0.3
  - @graphql-inspector/url-loader@4.0.2
  - @graphql-inspector/validate-command@4.0.3
  - @graphql-inspector/github-loader@4.0.2

## 4.0.2

### Patch Changes

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency
    [`@babel/core@7.22.8` ↗︎](https://www.npmjs.com/package/@babel/core/v/7.22.8) (from `7.22.1`,
    in `dependencies`)
  - Updated dependency [`tslib@2.6.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.0) (from
    `2.5.3`, in `dependencies`)

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies for all packages.

- Updated dependencies
  [[`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734),
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)]:
  - @graphql-inspector/audit-command@4.0.2
  - @graphql-inspector/code-loader@4.0.1
  - @graphql-inspector/commands@4.0.2
  - @graphql-inspector/config@4.0.1
  - @graphql-inspector/coverage-command@5.0.2
  - @graphql-inspector/diff-command@4.0.2
  - @graphql-inspector/docs-command@4.0.2
  - @graphql-inspector/git-loader@4.0.1
  - @graphql-inspector/github-loader@4.0.1
  - @graphql-inspector/graphql-loader@4.0.1
  - @graphql-inspector/introspect-command@4.0.2
  - @graphql-inspector/json-loader@4.0.1
  - @graphql-inspector/loaders@4.0.2
  - @graphql-inspector/serve-command@4.0.2
  - @graphql-inspector/similar-command@4.0.2
  - @graphql-inspector/url-loader@4.0.1
  - @graphql-inspector/validate-command@4.0.2

## 4.0.1

### Patch Changes

- Updated dependencies
  [[`e448617f`](https://github.com/kamilkisiela/graphql-inspector/commit/e448617fdd60b89bac9ecde7db59cf5e4ce39d22),
  [`733fec4a`](https://github.com/kamilkisiela/graphql-inspector/commit/733fec4a7ea56da379e56b57e3eaa26c05dc9db5),
  [`e448617f`](https://github.com/kamilkisiela/graphql-inspector/commit/e448617fdd60b89bac9ecde7db59cf5e4ce39d22),
  [`733fec4a`](https://github.com/kamilkisiela/graphql-inspector/commit/733fec4a7ea56da379e56b57e3eaa26c05dc9db5)]:
  - @graphql-inspector/commands@4.0.1
  - @graphql-inspector/loaders@4.0.1
  - @graphql-inspector/audit-command@4.0.1
  - @graphql-inspector/coverage-command@5.0.1
  - @graphql-inspector/diff-command@4.0.1
  - @graphql-inspector/docs-command@4.0.1
  - @graphql-inspector/introspect-command@4.0.1
  - @graphql-inspector/serve-command@4.0.1
  - @graphql-inspector/similar-command@4.0.1
  - @graphql-inspector/validate-command@4.0.1

## 4.0.0

### Major Changes

- [#2510](https://github.com/kamilkisiela/graphql-inspector/pull/2510)
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update major dependcies & drop node 14

### Patch Changes

- [#2484](https://github.com/kamilkisiela/graphql-inspector/pull/2484)
  [`81a1b57e`](https://github.com/kamilkisiela/graphql-inspector/commit/81a1b57e4f8112c9b71b35f81c6e99d4bda9c341)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency
    [`@babel/core@7.21.8` ↗︎](https://www.npmjs.com/package/@babel/core/v/7.21.8) (from `7.21.5`,
    in `dependencies`)

- [#2510](https://github.com/kamilkisiela/graphql-inspector/pull/2510)
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency
    [`@babel/core@7.22.1` ↗︎](https://www.npmjs.com/package/@babel/core/v/7.22.1) (from `7.21.8`,
    in `dependencies`)
  - Updated dependency [`tslib@2.5.3` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.3) (from
    `2.5.0`, in `dependencies`)
- Updated dependencies
  [[`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`f4b2b1dd`](https://github.com/kamilkisiela/graphql-inspector/commit/f4b2b1dd680b1520b75704f9c384fd0b248a88be),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`f4b2b1dd`](https://github.com/kamilkisiela/graphql-inspector/commit/f4b2b1dd680b1520b75704f9c384fd0b248a88be),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`6e9235d3`](https://github.com/kamilkisiela/graphql-inspector/commit/6e9235d3925979157d420996d358a14ab982edae),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`f4b2b1dd`](https://github.com/kamilkisiela/graphql-inspector/commit/f4b2b1dd680b1520b75704f9c384fd0b248a88be),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236),
  [`f4b2b1dd`](https://github.com/kamilkisiela/graphql-inspector/commit/f4b2b1dd680b1520b75704f9c384fd0b248a88be),
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)]:
  - @graphql-inspector/audit-command@4.0.0
  - @graphql-inspector/code-loader@4.0.0
  - @graphql-inspector/commands@4.0.0
  - @graphql-inspector/config@4.0.0
  - @graphql-inspector/coverage-command@5.0.0
  - @graphql-inspector/diff-command@4.0.0
  - @graphql-inspector/docs-command@4.0.0
  - @graphql-inspector/git-loader@4.0.0
  - @graphql-inspector/github-loader@4.0.0
  - @graphql-inspector/graphql-loader@4.0.0
  - @graphql-inspector/introspect-command@4.0.0
  - @graphql-inspector/json-loader@4.0.0
  - @graphql-inspector/loaders@4.0.0
  - @graphql-inspector/serve-command@4.0.0
  - @graphql-inspector/similar-command@4.0.0
  - @graphql-inspector/url-loader@4.0.0
  - @graphql-inspector/validate-command@4.0.0

## 3.4.19

### Patch Changes

- [#2476](https://github.com/kamilkisiela/graphql-inspector/pull/2476)
  [`ccfecba2`](https://github.com/kamilkisiela/graphql-inspector/commit/ccfecba2ca619fb10bfbc5f69e4ad1952b3ea9cc)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`yargs@17.7.2` ↗︎](https://www.npmjs.com/package/yargs/v/17.7.2) (from
    `17.7.1`, in `dependencies`)

- [#2477](https://github.com/kamilkisiela/graphql-inspector/pull/2477)
  [`5aececfd`](https://github.com/kamilkisiela/graphql-inspector/commit/5aececfd2f5fc2c0a1f42666fc5d1764088a2da0)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@babel/core@7.21.5` ↗︎](https://www.npmjs.com/package/@babel/core/v/7.21.5) (from `7.21.4`,
    in `dependencies`)
- Updated dependencies
  [[`ccfecba2`](https://github.com/kamilkisiela/graphql-inspector/commit/ccfecba2ca619fb10bfbc5f69e4ad1952b3ea9cc)]:
  - @graphql-inspector/commands@3.4.8
  - @graphql-inspector/audit-command@3.4.15
  - @graphql-inspector/coverage-command@4.0.11
  - @graphql-inspector/diff-command@3.4.15
  - @graphql-inspector/docs-command@3.4.9
  - @graphql-inspector/introspect-command@3.4.15
  - @graphql-inspector/serve-command@3.4.10
  - @graphql-inspector/similar-command@3.4.15
  - @graphql-inspector/validate-command@3.5.4

## 3.4.18

### Patch Changes

- Updated dependencies
  [[`792fd73f`](https://github.com/kamilkisiela/graphql-inspector/commit/792fd73f91eea2fa87b60f53ae293287712653b1),
  [`792fd73f`](https://github.com/kamilkisiela/graphql-inspector/commit/792fd73f91eea2fa87b60f53ae293287712653b1),
  [`792fd73f`](https://github.com/kamilkisiela/graphql-inspector/commit/792fd73f91eea2fa87b60f53ae293287712653b1)]:
  - @graphql-inspector/code-loader@3.4.5
  - @graphql-inspector/git-loader@3.4.5
  - @graphql-inspector/loaders@3.4.7
  - @graphql-inspector/commands@3.4.7
  - @graphql-inspector/audit-command@3.4.14
  - @graphql-inspector/coverage-command@4.0.10
  - @graphql-inspector/diff-command@3.4.14
  - @graphql-inspector/docs-command@3.4.8
  - @graphql-inspector/introspect-command@3.4.14
  - @graphql-inspector/serve-command@3.4.9
  - @graphql-inspector/similar-command@3.4.14
  - @graphql-inspector/validate-command@3.5.3

## 3.4.17

### Patch Changes

- Updated dependencies
  [[`1b1b954c`](https://github.com/kamilkisiela/graphql-inspector/commit/1b1b954ca7b67a86f4eeef82737559e09fff09c1)]:
  - @graphql-inspector/coverage-command@4.0.9
  - @graphql-inspector/audit-command@3.4.13
  - @graphql-inspector/diff-command@3.4.13
  - @graphql-inspector/introspect-command@3.4.13
  - @graphql-inspector/serve-command@3.4.8
  - @graphql-inspector/similar-command@3.4.13
  - @graphql-inspector/validate-command@3.5.2

## 3.4.16

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@3.4.12
  - @graphql-inspector/coverage-command@4.0.8
  - @graphql-inspector/diff-command@3.4.12
  - @graphql-inspector/introspect-command@3.4.12
  - @graphql-inspector/similar-command@3.4.12
  - @graphql-inspector/validate-command@3.5.1

## 3.4.15

### Patch Changes

- Updated dependencies
  [[`1180f761`](https://github.com/kamilkisiela/graphql-inspector/commit/1180f7614f2cf8c68410be07e1a7615c8bb83625)]:
  - @graphql-inspector/validate-command@3.5.0
  - @graphql-inspector/audit-command@3.4.11
  - @graphql-inspector/coverage-command@4.0.7
  - @graphql-inspector/diff-command@3.4.11
  - @graphql-inspector/introspect-command@3.4.11
  - @graphql-inspector/similar-command@3.4.11

## 3.4.14

### Patch Changes

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `^2.0.0`, in `dependencies`)
  - Updated dependency [`yargs@17.7.1` ↗︎](https://www.npmjs.com/package/yargs/v/17.7.1) (from
    `17.2.1`, in `dependencies`)

- [#2453](https://github.com/kamilkisiela/graphql-inspector/pull/2453)
  [`2b348909`](https://github.com/kamilkisiela/graphql-inspector/commit/2b348909abfe41a2fc45555d37c7e6f3d94e94b7)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Added dependency [`@babel/core@7.21.4` ↗︎](https://www.npmjs.com/package/@babel/core/v/7.21.4)
    (to `dependencies`)

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies

- Updated dependencies
  [[`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`2b348909`](https://github.com/kamilkisiela/graphql-inspector/commit/2b348909abfe41a2fc45555d37c7e6f3d94e94b7),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`89db2b41`](https://github.com/kamilkisiela/graphql-inspector/commit/89db2b413cbe6f7e268342cef281a86b52dff506),
  [`2b348909`](https://github.com/kamilkisiela/graphql-inspector/commit/2b348909abfe41a2fc45555d37c7e6f3d94e94b7),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`89db2b41`](https://github.com/kamilkisiela/graphql-inspector/commit/89db2b413cbe6f7e268342cef281a86b52dff506),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)]:
  - @graphql-inspector/audit-command@3.4.10
  - @graphql-inspector/code-loader@3.4.4
  - @graphql-inspector/commands@3.4.6
  - @graphql-inspector/config@3.4.5
  - @graphql-inspector/coverage-command@4.0.6
  - @graphql-inspector/diff-command@3.4.10
  - @graphql-inspector/docs-command@3.4.7
  - @graphql-inspector/git-loader@3.4.4
  - @graphql-inspector/github-loader@3.4.4
  - @graphql-inspector/graphql-loader@3.4.4
  - @graphql-inspector/introspect-command@3.4.10
  - @graphql-inspector/json-loader@3.4.4
  - @graphql-inspector/loaders@3.4.6
  - @graphql-inspector/serve-command@3.4.7
  - @graphql-inspector/similar-command@3.4.10
  - @graphql-inspector/url-loader@3.4.4
  - @graphql-inspector/validate-command@3.4.10

## 3.4.13

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@3.4.9
  - @graphql-inspector/coverage-command@4.0.5
  - @graphql-inspector/diff-command@3.4.9
  - @graphql-inspector/introspect-command@3.4.9
  - @graphql-inspector/similar-command@3.4.9
  - @graphql-inspector/validate-command@3.4.9

## 3.4.12

### Patch Changes

- [#2433](https://github.com/kamilkisiela/graphql-inspector/pull/2433)
  [`296b75bf`](https://github.com/kamilkisiela/graphql-inspector/commit/296b75bfcc3666e248c535205f32a752b8170720)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix `bin` for entry file

## 3.4.11

### Patch Changes

- [#2429](https://github.com/kamilkisiela/graphql-inspector/pull/2429)
  [`5dceaf22`](https://github.com/kamilkisiela/graphql-inspector/commit/5dceaf220cba479fe88263fa499139b58941a4e0)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix "bin" in the package.json

## 3.4.10

### Patch Changes

- [#2419](https://github.com/kamilkisiela/graphql-inspector/pull/2419)
  [`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update `bob` version -> change the way we
  build the packages (Dist folder build now esm and cjs versions)
- Updated dependencies
  [[`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)]:
  - @graphql-inspector/introspect-command@3.4.8
  - @graphql-inspector/commands@3.4.5
  - @graphql-inspector/coverage-command@4.0.4
  - @graphql-inspector/validate-command@3.4.8
  - @graphql-inspector/similar-command@3.4.8
  - @graphql-inspector/graphql-loader@3.4.3
  - @graphql-inspector/loaders@3.4.5
  - @graphql-inspector/audit-command@3.4.8
  - @graphql-inspector/serve-command@3.4.6
  - @graphql-inspector/github-loader@3.4.3
  - @graphql-inspector/diff-command@3.4.8
  - @graphql-inspector/docs-command@3.4.6
  - @graphql-inspector/code-loader@3.4.3
  - @graphql-inspector/json-loader@3.4.3
  - @graphql-inspector/git-loader@3.4.3
  - @graphql-inspector/url-loader@3.4.3
  - @graphql-inspector/config@3.4.4

## 3.4.9

### Patch Changes

- [#2412](https://github.com/kamilkisiela/graphql-inspector/pull/2412)
  [`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)
  Thanks [@dotansimha](https://github.com/dotansimha)! - Bump all packages to fix issues with
  previous release

- Updated dependencies
  [[`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)]:
  - @graphql-inspector/audit-command@3.4.7
  - @graphql-inspector/commands@3.4.4
  - @graphql-inspector/coverage-command@4.0.3
  - @graphql-inspector/diff-command@3.4.7
  - @graphql-inspector/docs-command@3.4.5
  - @graphql-inspector/introspect-command@3.4.7
  - @graphql-inspector/serve-command@3.4.5
  - @graphql-inspector/similar-command@3.4.7
  - @graphql-inspector/validate-command@3.4.7
  - @graphql-inspector/config@3.4.3
  - @graphql-inspector/code-loader@3.4.2
  - @graphql-inspector/git-loader@3.4.2
  - @graphql-inspector/github-loader@3.4.2
  - @graphql-inspector/graphql-loader@3.4.2
  - @graphql-inspector/json-loader@3.4.2
  - @graphql-inspector/loaders@3.4.4
  - @graphql-inspector/url-loader@3.4.2

## 3.4.8

### Patch Changes

- Updated dependencies
  [[`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8)]:
  - @graphql-inspector/audit-command@3.4.6
  - @graphql-inspector/code-loader@3.4.1
  - @graphql-inspector/commands@3.4.3
  - @graphql-inspector/config@3.4.2
  - @graphql-inspector/coverage-command@4.0.2
  - @graphql-inspector/diff-command@3.4.6
  - @graphql-inspector/docs-command@3.4.4
  - @graphql-inspector/git-loader@3.4.1
  - @graphql-inspector/github-loader@3.4.1
  - @graphql-inspector/graphql-loader@3.4.1
  - @graphql-inspector/introspect-command@3.4.6
  - @graphql-inspector/json-loader@3.4.1
  - @graphql-inspector/loaders@3.4.3
  - @graphql-inspector/serve-command@3.4.4
  - @graphql-inspector/similar-command@3.4.6
  - @graphql-inspector/url-loader@3.4.1
  - @graphql-inspector/validate-command@3.4.6

## 3.4.7

### Patch Changes

- Updated dependencies
  [[`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`5cdc5ae9`](https://github.com/kamilkisiela/graphql-inspector/commit/5cdc5ae995df39f12b5a4731be488ff1aa2add08),
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`5cdc5ae9`](https://github.com/kamilkisiela/graphql-inspector/commit/5cdc5ae995df39f12b5a4731be488ff1aa2add08),
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641)]:
  - @graphql-inspector/audit-command@3.4.5
  - @graphql-inspector/commands@3.4.2
  - @graphql-inspector/config@3.4.1
  - @graphql-inspector/coverage-command@4.0.1
  - @graphql-inspector/docs-command@3.4.3
  - @graphql-inspector/loaders@3.4.2
  - @graphql-inspector/serve-command@3.4.3
  - @graphql-inspector/validate-command@3.4.5
  - @graphql-inspector/diff-command@3.4.5
  - @graphql-inspector/introspect-command@3.4.5
  - @graphql-inspector/similar-command@3.4.5

## 3.4.6

### Patch Changes

- Updated dependencies
  [[`b17ee0a3`](https://github.com/kamilkisiela/graphql-inspector/commit/b17ee0a380a7153bf4c0a1a23e5a725726e51d0f)]:
  - @graphql-inspector/coverage-command@4.0.0
  - @graphql-inspector/audit-command@3.4.4
  - @graphql-inspector/diff-command@3.4.4
  - @graphql-inspector/introspect-command@3.4.4
  - @graphql-inspector/similar-command@3.4.4
  - @graphql-inspector/validate-command@3.4.4

## 3.4.5

### Patch Changes

- Updated dependencies
  [[`1dc21de4`](https://github.com/kamilkisiela/graphql-inspector/commit/1dc21de4bf41573fb58c416af40f5c9eab5f56a1),
  [`1dc21de4`](https://github.com/kamilkisiela/graphql-inspector/commit/1dc21de4bf41573fb58c416af40f5c9eab5f56a1)]:
  - @graphql-inspector/docs-command@3.4.2
  - @graphql-inspector/serve-command@3.4.2
  - @graphql-inspector/audit-command@3.4.3
  - @graphql-inspector/coverage-command@3.4.4
  - @graphql-inspector/diff-command@3.4.3
  - @graphql-inspector/introspect-command@3.4.3
  - @graphql-inspector/similar-command@3.4.3
  - @graphql-inspector/validate-command@3.4.3

## 3.4.4

### Patch Changes

- Updated dependencies
  [[`1118f360`](https://github.com/kamilkisiela/graphql-inspector/commit/1118f3604a68db20a6a3a9013ef8a954034362f3)]:
  - @graphql-inspector/coverage-command@3.4.3

## 3.4.3

### Patch Changes

- [#2289](https://github.com/kamilkisiela/graphql-inspector/pull/2289)
  [`e7776a87`](https://github.com/kamilkisiela/graphql-inspector/commit/e7776a87b540af5f72b4b234cf84c9f8e3108378)
  Thanks [@B2o5T](https://github.com/B2o5T)! - dependencies updates:
  - Updated dependency [`yargs@17.2.1` ↗︎](https://www.npmjs.com/package/yargs/v/17.2.1) (from
    `17.6.2`, in `dependencies`)
- Updated dependencies
  [[`ddd29e27`](https://github.com/kamilkisiela/graphql-inspector/commit/ddd29e270974d26aa15d4939656eeae43f6dba33),
  [`e7776a87`](https://github.com/kamilkisiela/graphql-inspector/commit/e7776a87b540af5f72b4b234cf84c9f8e3108378),
  [`f5f2441c`](https://github.com/kamilkisiela/graphql-inspector/commit/f5f2441ce11dd48a336180cae3276da4eb7fa15c)]:
  - @graphql-inspector/audit-command@3.4.2
  - @graphql-inspector/commands@3.4.1
  - @graphql-inspector/loaders@3.4.1
  - @graphql-inspector/coverage-command@3.4.2
  - @graphql-inspector/diff-command@3.4.2
  - @graphql-inspector/docs-command@3.4.1
  - @graphql-inspector/introspect-command@3.4.2
  - @graphql-inspector/serve-command@3.4.1
  - @graphql-inspector/similar-command@3.4.2
  - @graphql-inspector/validate-command@3.4.2

## 3.4.2

### Patch Changes

- [#2254](https://github.com/kamilkisiela/graphql-inspector/pull/2254)
  [`4f7ae668`](https://github.com/kamilkisiela/graphql-inspector/commit/4f7ae66891694ccf5d3b7a5d24f778d9d1b9bcb8)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Added dependency
    [`@graphql-inspector/config@3.4.0` ↗︎](https://www.npmjs.com/package/@graphql-inspector/config/v/3.4.0)
    (to `dependencies`)

## 3.4.1

### Patch Changes

- Updated dependencies []:
  - @graphql-inspector/audit-command@3.4.1
  - @graphql-inspector/coverage-command@3.4.1
  - @graphql-inspector/diff-command@3.4.1
  - @graphql-inspector/introspect-command@3.4.1
  - @graphql-inspector/similar-command@3.4.1
  - @graphql-inspector/validate-command@3.4.1
