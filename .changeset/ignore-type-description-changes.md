---
'@graphql-inspector/core': patch
---

The `ignoreDescriptionChanges` rule now also ignores descriptions that are added to or removed from
a type (`TYPE_DESCRIPTION_ADDED` and `TYPE_DESCRIPTION_REMOVED`). Previously only
`TYPE_DESCRIPTION_CHANGED` was ignored, so adding or removing a type description was still reported.
