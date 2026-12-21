---
'@graphql-inspector/core': minor
'@graphql-inspector/coverage-command': minor
---

The `coverage` command now reports input object fields. Each input type gets an entry in the new
`inputTypes` map, with hits per field, and the stats gain `numInputTypes`, `numInputTypesCovered`,
`numInputTypesCoveredFully`, `numInputFields` and `numInputFieldsCovered`. Only fields written as
literal values in documents count; fields passed through variables do not.
([#3042](https://github.com/graphql-hive/graphql-inspector/issues/3042))
