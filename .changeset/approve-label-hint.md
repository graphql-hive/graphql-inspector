---
'@graphql-inspector/action': minor
---

A check that fails on breaking changes now names the `approve-label` to add to the pull request in
its summary, and a check that passed because of that label says so. With
`create-action-check: false`, the failure message changes from `failure` to
`Something is wrong with your schema.` followed by the same label suggestion.
