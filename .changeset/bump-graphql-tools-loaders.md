---
'@graphql-inspector/action': patch
'@graphql-inspector/audit-command': patch
'@graphql-inspector/ci': patch
'@graphql-inspector/cli': patch
'@graphql-inspector/code-loader': patch
'@graphql-inspector/commands': patch
'@graphql-inspector/compare-changes': patch
'@graphql-inspector/config': patch
'@graphql-inspector/core': patch
'@graphql-inspector/coverage-command': patch
'@graphql-inspector/diff-command': patch
'@graphql-inspector/docs-command': patch
'@graphql-inspector/git-loader': patch
'@graphql-inspector/github-loader': patch
'@graphql-inspector/graphql-loader': patch
'@graphql-inspector/introspect-command': patch
'@graphql-inspector/json-loader': patch
'@graphql-inspector/loaders': patch
'@graphql-inspector/logger': patch
'@graphql-inspector/patch': patch
'@graphql-inspector/serve-command': patch
'@graphql-inspector/similar-command': patch
'@graphql-inspector/url-loader': patch
'@graphql-inspector/validate-command': patch
---

Update `@graphql-tools/*` dependencies to their latest majors: `@graphql-tools/load@9`, `@graphql-tools/url-loader@10`, `@graphql-tools/github-loader@10`, `@graphql-tools/{code,graphql,json}-file-loader@9`, `@graphql-tools/git-loader@9` and `@graphql-tools/utils@13`. Update `graphql-yoga` (used by `serve`) to v6.

These upstream releases require Node.js `>=22.18.0`, so `engines.node` is now `>=22.18.0` for all packages (it previously still stated `>=18.0.0`, although Node.js 20 support was already dropped).
