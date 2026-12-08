# Releasing

This document is for maintainers. It covers how npm packages and the Docker image are published.

## npm packages

npm releases are managed by [Changesets](https://github.com/changesets/changesets) through
`.github/workflows/release.yml`:

- **Stable:** pull requests that include a changeset are collected into an "Upcoming Release
  Changes" pull request. Merging that pull request publishes the new versions to npm.
- **Alpha:** every pull request opened from a branch in this repository (not a fork) that includes a
  changeset publishes a snapshot version under the `alpha` npm tag.

npm versions are immutable: a published version can never be overwritten or reused.

## Docker image

The image is published to
[`kamilkisiela/graphql-inspector`](https://hub.docker.com/r/kamilkisiela/graphql-inspector) by
`.github/workflows/docker.yml`. Every build is multi-arch (`linux/amd64` and `linux/arm64`).

### Automatic builds

| Trigger                                         | Docker tags published         |
| ----------------------------------------------- | ----------------------------- |
| Push to `master`                                | `master`                      |
| Push a git tag, e.g. `v7.1.0`                   | `v7.1.0` and `latest`         |
| Release that publishes `@graphql-inspector/cli` | `v<cli version>` and `latest` |

> [!WARNING]
>
> Pushing **any** git tag also moves `latest`, including prerelease tags such as `v8.0.0-alpha.0`.
> Use a manual build for prereleases instead.

Merging the "Upcoming Release Changes" pull request does not create a git tag that triggers this
workflow. Instead, when the release publishes `@graphql-inspector/cli`, `release.yml` runs this
workflow and publishes `v<cli version>` (read from `packages/cli/package.json`) and `latest`. The
merge also pushes to `master`, so the `master` image is refreshed as well. A release that does not
publish the CLI leaves the versioned image and `latest` unchanged. The git-tag warning above still
applies to any git tag you push yourself.

### Manual builds

Use a manual build to publish an alpha, or any other one-off image, from a branch:

1. Open **Actions** → **Publish Docker image** → **Run workflow**.
2. In **Use workflow from**, pick the branch to build.
3. In **Docker image tag to publish**, enter the tag. It defaults to `alpha`.
4. Click **Run workflow**.

When the run finishes, the image is available as `kamilkisiela/graphql-inspector:<tag>`.

Things to know:

- A manual build publishes only the tag you enter and never moves `latest`, unless you enter
  `latest` yourself.
- Docker tags are mutable. Publishing the same tag again replaces it, so the shared `alpha` tag
  always points at the most recent manual build. For an image that won't be replaced, use a unique
  tag such as `alpha-<short-commit-sha>`.
- Anyone with write access to the repository can run a manual build.
- The selected branch must contain the `workflow_dispatch` trigger in its copy of `docker.yml`.
  Branches or tags created before that trigger was added cannot be built this way.
