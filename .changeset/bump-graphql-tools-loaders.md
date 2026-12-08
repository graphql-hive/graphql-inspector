---
'@graphql-inspector/action': major
'@graphql-inspector/audit-command': major
'@graphql-inspector/ci': major
'@graphql-inspector/cli': major
'@graphql-inspector/code-loader': major
'@graphql-inspector/commands': major
'@graphql-inspector/compare-changes': major
'@graphql-inspector/config': major
'@graphql-inspector/core': major
'@graphql-inspector/coverage-command': major
'@graphql-inspector/diff-command': major
'@graphql-inspector/docs-command': major
'@graphql-inspector/git-loader': major
'@graphql-inspector/github-loader': major
'@graphql-inspector/graphql-loader': major
'@graphql-inspector/introspect-command': major
'@graphql-inspector/json-loader': major
'@graphql-inspector/loaders': major
'@graphql-inspector/logger': major
'@graphql-inspector/patch': major
'@graphql-inspector/serve-command': major
'@graphql-inspector/similar-command': major
'@graphql-inspector/url-loader': major
'@graphql-inspector/validate-command': major
---

**BREAKING:** Update `@graphql-tools/*` dependencies to their latest majors: `@graphql-tools/load@9`, `@graphql-tools/url-loader@10`, `@graphql-tools/github-loader@10`, `@graphql-tools/{code,graphql,json}-file-loader@9`, `@graphql-tools/git-loader@9` and `@graphql-tools/utils@13`. Update `graphql-yoga` (used by `serve`) to v6.

**BREAKING:** These upstream releases require Node.js `>=22.18.0`, so `engines.node` is now `>=22.18.0` for all packages (it previously still stated `>=18.0.0`, although Node.js 20 support was already dropped).
