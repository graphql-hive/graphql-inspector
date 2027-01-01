# @graphql-inspector/logger

## 7.0.1

### Patch Changes

- [#2654](https://github.com/graphql-hive/graphql-inspector/pull/2654)
  [`094cd96`](https://github.com/graphql-hive/graphql-inspector/commit/094cd96f3967bbd01c3f4fe63941ed5ac7e38089)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`figures@^6.1.0` ↗︎](https://www.npmjs.com/package/figures/v/6.1.0) (from
    `^3.2.0`, in `dependencies`)

- [#2873](https://github.com/graphql-hive/graphql-inspector/pull/2873)
  [`e2d499b`](https://github.com/graphql-hive/graphql-inspector/commit/e2d499b094b059ed132a2cd81b922c30e974bba6)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`log-symbols@^6.0.0` ↗︎](https://www.npmjs.com/package/log-symbols/v/6.0.0)
    (from `^4.1.0`, in `dependencies`)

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

## 6.0.0

### Major Changes

- [#2965](https://github.com/graphql-hive/graphql-inspector/pull/2965)
  [`f640d71`](https://github.com/graphql-hive/graphql-inspector/commit/f640d7126c7862b7ceeb88de6c17d8dd9df19397)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Add support for `graphql-js@17`.

  **BREAKING** Drop support for Node.js 20

  **BREAKING** Drop support for GraphQL 14 and 15

## 5.0.1

### Patch Changes

- [#2747](https://github.com/kamilkisiela/graphql-inspector/pull/2747)
  [`9c36138`](https://github.com/kamilkisiela/graphql-inspector/commit/9c3613806803343af8e3081ffc6fea243cea72b2)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency [`std-env@3.7.0` ↗︎](https://www.npmjs.com/package/std-env/v/3.7.0) (from
    `3.3.3`, in `dependencies`)

## 5.0.0

### Major Changes

- [#2719](https://github.com/kamilkisiela/graphql-inspector/pull/2719)
  [`50874f2`](https://github.com/kamilkisiela/graphql-inspector/commit/50874f2d35d0d5ffda133bb35bb7ce0f8cdb64c3)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Upgrade the Node version from 16 to 18, as
  the minimum required version is now 18. Additionally, ensure that GraphQL Yoga is upgraded to
  version 5.

## 4.0.2

### Patch Changes

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.6.2` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.2) (from `2.6.0`,
    in `dependencies`)

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Patch update - dependencies

## 4.0.1

### Patch Changes

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.6.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.0) (from `2.5.3`,
    in `dependencies`)

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies for all packages.

## 4.0.0

### Major Changes

- [#2510](https://github.com/kamilkisiela/graphql-inspector/pull/2510)
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update major dependcies & drop node 14

### Patch Changes

- [#2510](https://github.com/kamilkisiela/graphql-inspector/pull/2510)
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency [`std-env@3.3.3` ↗︎](https://www.npmjs.com/package/std-env/v/3.3.3) (from
    `3.3.2`, in `dependencies`)
  - Updated dependency [`tslib@2.5.3` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.3) (from `2.5.0`,
    in `dependencies`)

## 3.4.6

### Patch Changes

- [#2452](https://github.com/kamilkisiela/graphql-inspector/pull/2452)
  [`1b1b954c`](https://github.com/kamilkisiela/graphql-inspector/commit/1b1b954ca7b67a86f4eeef82737559e09fff09c1)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Add a new stats display for coverage
  command + display new Total queries / mutations / Sub

## 3.4.5

### Patch Changes

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`log-symbols@4.1.0` ↗︎](https://www.npmjs.com/package/log-symbols/v/4.1.0)
    (from `^4.1.0`, in `dependencies`)
  - Updated dependency [`tslib@2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `^2.0.0`, in `dependencies`)

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies

## 3.4.4

### Patch Changes

- [#2419](https://github.com/kamilkisiela/graphql-inspector/pull/2419)
  [`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update `bob` version -> change the way we
  build the packages (Dist folder build now esm and cjs versions)

## 3.4.3

### Patch Changes

- [#2412](https://github.com/kamilkisiela/graphql-inspector/pull/2412)
  [`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)
  Thanks [@dotansimha](https://github.com/dotansimha)! - Bump all packages to fix issues with
  previous release

## 3.4.2

### Patch Changes

- [#2311](https://github.com/kamilkisiela/graphql-inspector/pull/2311)
  [`2f1ca44f`](https://github.com/kamilkisiela/graphql-inspector/commit/2f1ca44f9283aee6c35feb95d384c1bf8e71cfb9)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`std-env@3.3.2` ↗︎](https://www.npmjs.com/package/std-env/v/3.3.2) (from
    `2.3.1`, in `dependencies`)

- [#2324](https://github.com/kamilkisiela/graphql-inspector/pull/2324)
  [`a7b691fc`](https://github.com/kamilkisiela/graphql-inspector/commit/a7b691fcce2545b9369c88b53f067216053fe2e1)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:

  - Updated dependency [`figures@5.0.0` ↗︎](https://www.npmjs.com/package/figures/v/5.0.0) (from
    `3.2.0`, in `dependencies`)

- [#2338](https://github.com/kamilkisiela/graphql-inspector/pull/2338)
  [`6e141f8b`](https://github.com/kamilkisiela/graphql-inspector/commit/6e141f8ba332347f4804bc06df764cb263163ef3)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:
  - Updated dependency [`figures@3.2.0` ↗︎](https://www.npmjs.com/package/figures/v/3.2.0) (from
    `5.0.0`, in `dependencies`)

## 3.4.1

### Patch Changes

- [#2274](https://github.com/kamilkisiela/graphql-inspector/pull/2274)
  [`a3f10d5c`](https://github.com/kamilkisiela/graphql-inspector/commit/a3f10d5c675b8394ca6617afae43df70fe9e2d94)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`std-env@2.3.1` ↗︎](https://www.npmjs.com/package/std-env/v/2.3.1) (from
    `2.3.0`, in `dependencies`)
