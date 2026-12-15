---
'@graphql-inspector/validate-command': patch
---

The `validate` command now lists documents that use deprecated fields but have no errors. Previously
it printed `Detected 1 document with deprecated fields:` without the file name or the deprecation
warning.
