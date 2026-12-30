# @graphql-inspector/ci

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

### Patch Changes

- Updated dependencies
  [[`0df276c`](https://github.com/graphql-hive/graphql-inspector/commit/0df276ce544dc20a001aa80809d0735d9e91756a)]:
  - @graphql-inspector/commands@8.0.0
  - @graphql-inspector/config@6.0.0
  - @graphql-inspector/loaders@6.0.0
  - @graphql-inspector/logger@7.0.0

## 6.0.1

### Patch Changes

- Updated dependencies
  [[`bc73368`](https://github.com/graphql-hive/graphql-inspector/commit/bc733682dc1e56df7cc8585e72f87790a4e2c145)]:
  - @graphql-inspector/commands@7.0.1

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
  - @graphql-inspector/loaders@5.0.0
  - @graphql-inspector/config@5.0.0
  - @graphql-inspector/logger@6.0.0

## 5.0.7

### Patch Changes

- Updated dependencies
  [[`2fc8b25`](https://github.com/graphql-hive/graphql-inspector/commit/2fc8b254b425b63781b59c5913b7043a3f95c68a)]:
  - @graphql-inspector/commands@6.0.0
  - @graphql-inspector/loaders@4.1.0

## 5.0.6

### Patch Changes

- Updated dependencies
  [[`8df7cd6`](https://github.com/kamilkisiela/graphql-inspector/commit/8df7cd6969c28d1c15eccc1231fd67983db0cded)]:
  - @graphql-inspector/loaders@4.0.5

## 5.0.5

### Patch Changes

- Updated dependencies
  [[`77b3a2e`](https://github.com/kamilkisiela/graphql-inspector/commit/77b3a2e630505ea66b26fde45b22fc10392ca108),
  [`9c36138`](https://github.com/kamilkisiela/graphql-inspector/commit/9c3613806803343af8e3081ffc6fea243cea72b2)]:
  - @graphql-inspector/loaders@4.0.4
  - @graphql-inspector/logger@5.0.1

## 5.0.4

### Patch Changes

- Updated dependencies
  [[`12a2208`](https://github.com/kamilkisiela/graphql-inspector/commit/12a2208748d3ef987400e298eb796e9139357a53)]:
  - @graphql-inspector/commands@5.0.4

## 5.0.3

### Patch Changes

- Updated dependencies
  [[`1600e72`](https://github.com/kamilkisiela/graphql-inspector/commit/1600e723a3bfb9941674d31b49da90e98463b20f),
  [`1600e72`](https://github.com/kamilkisiela/graphql-inspector/commit/1600e723a3bfb9941674d31b49da90e98463b20f)]:
  - @graphql-inspector/commands@5.0.3
  - @graphql-inspector/loaders@4.0.4

## 5.0.2

### Patch Changes

- Updated dependencies
  [[`87b25d3`](https://github.com/kamilkisiela/graphql-inspector/commit/87b25d32b298efb91213f593ea3fd98f9f4992c4),
  [`87b25d3`](https://github.com/kamilkisiela/graphql-inspector/commit/87b25d32b298efb91213f593ea3fd98f9f4992c4)]:
  - @graphql-inspector/commands@5.0.2
  - @graphql-inspector/loaders@4.0.4

## 5.0.1

### Patch Changes

- Updated dependencies
  [[`087d3ec`](https://github.com/kamilkisiela/graphql-inspector/commit/087d3ec2056812ee3682e8398d3d255bd7255f5f),
  [`087d3ec`](https://github.com/kamilkisiela/graphql-inspector/commit/087d3ec2056812ee3682e8398d3d255bd7255f5f),
  [`087d3ec`](https://github.com/kamilkisiela/graphql-inspector/commit/087d3ec2056812ee3682e8398d3d255bd7255f5f)]:
  - @graphql-inspector/commands@5.0.1
  - @graphql-inspector/loaders@5.0.1
  - @graphql-inspector/config@5.0.1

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
  - @graphql-inspector/loaders@5.0.0
  - @graphql-inspector/config@5.0.0
  - @graphql-inspector/logger@5.0.0

## 4.0.3

### Patch Changes

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.6.2` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.2) (from
    `2.6.0`, in `dependencies`)

- [#2638](https://github.com/kamilkisiela/graphql-inspector/pull/2638)
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Patch update - dependencies

- Updated dependencies
  [[`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`196070f5`](https://github.com/kamilkisiela/graphql-inspector/commit/196070f5069948701d0a23c94a7aee82217f3528),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11),
  [`533ebfd4`](https://github.com/kamilkisiela/graphql-inspector/commit/533ebfd43a3b66dc55ff0789ae5b574e3802de11)]:
  - @graphql-inspector/commands@4.0.3
  - @graphql-inspector/config@4.0.2
  - @graphql-inspector/loaders@4.0.3
  - @graphql-inspector/logger@4.0.2

## 4.0.2

### Patch Changes

- [#2569](https://github.com/kamilkisiela/graphql-inspector/pull/2569)
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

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
  [`bed4c437`](https://github.com/kamilkisiela/graphql-inspector/commit/bed4c4375ce1b9012ee57cb56e5472df97ea8734)]:
  - @graphql-inspector/commands@4.0.2
  - @graphql-inspector/config@4.0.1
  - @graphql-inspector/loaders@4.0.2
  - @graphql-inspector/logger@4.0.1

## 4.0.1

### Patch Changes

- Updated dependencies
  [[`e448617f`](https://github.com/kamilkisiela/graphql-inspector/commit/e448617fdd60b89bac9ecde7db59cf5e4ce39d22),
  [`733fec4a`](https://github.com/kamilkisiela/graphql-inspector/commit/733fec4a7ea56da379e56b57e3eaa26c05dc9db5),
  [`e448617f`](https://github.com/kamilkisiela/graphql-inspector/commit/e448617fdd60b89bac9ecde7db59cf5e4ce39d22),
  [`733fec4a`](https://github.com/kamilkisiela/graphql-inspector/commit/733fec4a7ea56da379e56b57e3eaa26c05dc9db5)]:
  - @graphql-inspector/commands@4.0.1
  - @graphql-inspector/loaders@4.0.1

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
  [`7944118e`](https://github.com/kamilkisiela/graphql-inspector/commit/7944118e8497bf8d6aabc9c31e3ea329bdcf3236)]:
  - @graphql-inspector/commands@4.0.0
  - @graphql-inspector/config@4.0.0
  - @graphql-inspector/loaders@4.0.0
  - @graphql-inspector/logger@4.0.0

## 3.4.12

### Patch Changes

- [#2476](https://github.com/kamilkisiela/graphql-inspector/pull/2476)
  [`ccfecba2`](https://github.com/kamilkisiela/graphql-inspector/commit/ccfecba2ca619fb10bfbc5f69e4ad1952b3ea9cc)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`yargs@17.7.2` ↗︎](https://www.npmjs.com/package/yargs/v/17.7.2) (from
    `17.7.1`, in `dependencies`)
- Updated dependencies
  [[`ccfecba2`](https://github.com/kamilkisiela/graphql-inspector/commit/ccfecba2ca619fb10bfbc5f69e4ad1952b3ea9cc)]:
  - @graphql-inspector/commands@3.4.8

## 3.4.11

### Patch Changes

- Updated dependencies
  [[`792fd73f`](https://github.com/kamilkisiela/graphql-inspector/commit/792fd73f91eea2fa87b60f53ae293287712653b1)]:
  - @graphql-inspector/loaders@3.4.7
  - @graphql-inspector/commands@3.4.7

## 3.4.10

### Patch Changes

- Updated dependencies
  [[`1b1b954c`](https://github.com/kamilkisiela/graphql-inspector/commit/1b1b954ca7b67a86f4eeef82737559e09fff09c1)]:
  - @graphql-inspector/logger@3.4.6

## 3.4.9

### Patch Changes

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - dependencies updates:

  - Updated dependency [`tslib@2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `^2.0.0`, in `dependencies`)
  - Updated dependency [`yargs@17.7.1` ↗︎](https://www.npmjs.com/package/yargs/v/17.7.1) (from
    `17.2.1`, in `dependencies`)

- [#2435](https://github.com/kamilkisiela/graphql-inspector/pull/2435)
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update dependencies

- Updated dependencies
  [[`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`2b348909`](https://github.com/kamilkisiela/graphql-inspector/commit/2b348909abfe41a2fc45555d37c7e6f3d94e94b7),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857),
  [`09214509`](https://github.com/kamilkisiela/graphql-inspector/commit/09214509bf938cfc9472288d08cea92cad116857)]:
  - @graphql-inspector/commands@3.4.6
  - @graphql-inspector/config@3.4.5
  - @graphql-inspector/loaders@3.4.6
  - @graphql-inspector/logger@3.4.5

## 3.4.8

### Patch Changes

- [#2433](https://github.com/kamilkisiela/graphql-inspector/pull/2433)
  [`296b75bf`](https://github.com/kamilkisiela/graphql-inspector/commit/296b75bfcc3666e248c535205f32a752b8170720)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix `bin` for entry file

## 3.4.7

### Patch Changes

- [#2429](https://github.com/kamilkisiela/graphql-inspector/pull/2429)
  [`5dceaf22`](https://github.com/kamilkisiela/graphql-inspector/commit/5dceaf220cba479fe88263fa499139b58941a4e0)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Fix "bin" in the package.json

## 3.4.6

### Patch Changes

- [#2419](https://github.com/kamilkisiela/graphql-inspector/pull/2419)
  [`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)
  Thanks [@TuvalSimha](https://github.com/TuvalSimha)! - Update `bob` version -> change the way we
  build the packages (Dist folder build now esm and cjs versions)
- Updated dependencies
  [[`34f84e8f`](https://github.com/kamilkisiela/graphql-inspector/commit/34f84e8f58a083f56d2d049a3b865d4fdfa468bc)]:
  - @graphql-inspector/commands@3.4.5
  - @graphql-inspector/loaders@3.4.5
  - @graphql-inspector/config@3.4.4
  - @graphql-inspector/logger@3.4.4

## 3.4.5

### Patch Changes

- [#2412](https://github.com/kamilkisiela/graphql-inspector/pull/2412)
  [`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)
  Thanks [@dotansimha](https://github.com/dotansimha)! - Bump all packages to fix issues with
  previous release

- Updated dependencies
  [[`5b275450`](https://github.com/kamilkisiela/graphql-inspector/commit/5b2754500d44771582310822fce629bb44d56528)]:
  - @graphql-inspector/commands@3.4.4
  - @graphql-inspector/config@3.4.3
  - @graphql-inspector/loaders@3.4.4
  - @graphql-inspector/logger@3.4.3

## 3.4.4

### Patch Changes

- Updated dependencies
  [[`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8),
  [`c00cb09b`](https://github.com/kamilkisiela/graphql-inspector/commit/c00cb09b8576efe13745300456679bda0b2675aa),
  [`948981ef`](https://github.com/kamilkisiela/graphql-inspector/commit/948981ef61f2c72e31db982f2547f7ef6b9b48f8)]:
  - @graphql-inspector/commands@3.4.3
  - @graphql-inspector/config@3.4.2
  - @graphql-inspector/loaders@3.4.3

## 3.4.3

### Patch Changes

- Updated dependencies
  [[`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641),
  [`0d6ff6db`](https://github.com/kamilkisiela/graphql-inspector/commit/0d6ff6dbdfd51caffae30715bd66c77e7156a641)]:
  - @graphql-inspector/commands@3.4.2
  - @graphql-inspector/config@3.4.1
  - @graphql-inspector/loaders@3.4.2

## 3.4.2

### Patch Changes

- Updated dependencies
  [[`2f1ca44f`](https://github.com/kamilkisiela/graphql-inspector/commit/2f1ca44f9283aee6c35feb95d384c1bf8e71cfb9),
  [`a7b691fc`](https://github.com/kamilkisiela/graphql-inspector/commit/a7b691fcce2545b9369c88b53f067216053fe2e1),
  [`6e141f8b`](https://github.com/kamilkisiela/graphql-inspector/commit/6e141f8ba332347f4804bc06df764cb263163ef3)]:
  - @graphql-inspector/logger@3.4.2

## 3.4.1

### Patch Changes

- [#2289](https://github.com/kamilkisiela/graphql-inspector/pull/2289)
  [`e7776a87`](https://github.com/kamilkisiela/graphql-inspector/commit/e7776a87b540af5f72b4b234cf84c9f8e3108378)
  Thanks [@B2o5T](https://github.com/B2o5T)! - dependencies updates:
  - Updated dependency [`yargs@17.2.1` ↗︎](https://www.npmjs.com/package/yargs/v/17.2.1) (from
    `17.6.2`, in `dependencies`)
- Updated dependencies
  [[`e7776a87`](https://github.com/kamilkisiela/graphql-inspector/commit/e7776a87b540af5f72b4b234cf84c9f8e3108378),
  [`f5f2441c`](https://github.com/kamilkisiela/graphql-inspector/commit/f5f2441ce11dd48a336180cae3276da4eb7fa15c),
  [`a3f10d5c`](https://github.com/kamilkisiela/graphql-inspector/commit/a3f10d5c675b8394ca6617afae43df70fe9e2d94)]:
  - @graphql-inspector/commands@3.4.1
  - @graphql-inspector/loaders@3.4.1
  - @graphql-inspector/logger@3.4.1
