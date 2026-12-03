import { extname } from 'path';
import { buildClientSchema, buildSchema, GraphQLSchema, printSchema, Source } from 'graphql';
import * as core from '@actions/core';
import * as github from '@actions/github';
import { Rule } from '@graphql-inspector/core';
import { diff } from '../helpers/diff.js';
import { printSchemaFromEndpoint } from '../helpers/loaders.js';
import { produceSchema } from '../helpers/schema.js';
import { AnnotationFilterLevel, AnnotationLevel, CheckConclusion } from '../helpers/types.js';
import { createSummary, splitChangesIntoGroups } from '../helpers/utils.js';
import { updateCheckRun } from './checks.js';
import { fileLoader } from './files.js';
import { getAssociatedPullRequest, getCurrentCommitSha } from './git.js';
import { castToBoolean, getInputAsArray, isAnnotationFilterLevel, resolveRule } from './utils.js';

const CHECK_NAME = 'GraphQL Inspector';

export async function run() {
  core.info(`GraphQL Inspector started`);

  // env
  let ref = process.env.GITHUB_SHA!;
  const commitSha = getCurrentCommitSha();

  core.info(`Ref: ${ref}`);
  core.info(`Commit SHA: ${commitSha}`);

  const token = core.getInput('github-token', { required: true });
  const checkName = core.getInput('name') || CHECK_NAME;

  let workspace = process.env.GITHUB_WORKSPACE;

  if (!workspace) {
    return core.setFailed('Failed to resolve workspace directory. GITHUB_WORKSPACE is missing');
  }

  const useMerge = castToBoolean(core.getInput('experimental_merge'), true);
  const useAnnotations = castToBoolean(core.getInput('annotations'));
  const annotationLevel = core.getInput('annotation-level') || AnnotationFilterLevel.All;

  if (!isAnnotationFilterLevel(annotationLevel)) {
    return core.setFailed(
      `Invalid annotation-level. Expected one of: ${Object.values(AnnotationFilterLevel).join(', ')}.`,
    );
  }

  const failOnBreaking = castToBoolean(core.getInput('fail-on-breaking'));
  const endpoint: string = core.getInput('endpoint');
  const approveLabel: string = core.getInput('approve-label') || 'approved-breaking-change';
  const rulesList = getInputAsArray('rules') || [];
  const onUsage = core.getInput('onUsage');
  const createActionCheck = castToBoolean(core.getInput('create-action-check'), true);

  const octokit = github.getOctokit(token);

  // repo
  const { owner, repo } = github.context.repo;

  // pull request
  const pullRequest = await getAssociatedPullRequest(octokit, commitSha);

  let checkId = null;
  let seeCheckURL = '';
  if (createActionCheck) {
    core.info(`Creating a check named "${checkName}"`);

    const check = await octokit.rest.checks.create({
      owner,
      repo,
      name: checkName,
      head_sha: commitSha,
      status: 'in_progress',
    });

    checkId = check.data.id;
    seeCheckURL = ' For more info see: ' + check.data.html_url;

    core.info(`Check ID: ${checkId}`);
  } else {
    core.info('Skipping check creation - disabled by input option');
  }

  const schemaPointer = core.getInput('schema', { required: true });

  const loadFile = fileLoader({
    octokit,
    owner,
    repo,
  });

  if (!schemaPointer) {
    core.error('No `schema` variable');
    return core.setFailed('Failed to find `schema` variable');
  }

  const rules = rulesList
    .map(r => {
      const rule = resolveRule(r);

      if (!rule) {
        core.error(`Rule ${r} is invalid. Did you specify the correct path?`);
      }

      return rule;
    })
    .filter(Boolean) as Rule[];

  // Different lengths mean some rules were resolved to undefined
  if (rules.length !== rulesList.length) {
    return core.setFailed("Some rules weren't recognised");
  }

  let config;

  if (onUsage) {
    // real runtime require so ncc doesn't try to resolve it from the bundle
    const checkUsage = process
      // @ts-expect-error getBuiltinModule exists starting node v20.16.0
      .getBuiltinModule('module')
      .createRequire(import.meta.url)(onUsage);

    if (checkUsage) {
      config = {
        checkUsage,
      };
    }
  }

  let [schemaRef, schemaPath] = schemaPointer.split(':');

  if (useMerge && pullRequest?.state === 'open') {
    ref = `refs/pull/${pullRequest.number}/merge`;
    workspace = undefined;
    core.info(`EXPERIMENTAL - Using Pull Request ${ref}`);

    const baseRef = pullRequest.base?.ref;

    if (baseRef) {
      schemaRef = baseRef;
      core.info(`EXPERIMENTAL - Using ${baseRef} as base schema ref`);
    }
  }

  if (endpoint) {
    schemaPath = schemaPointer;
  }

  const isNewSchemaUrl = endpoint && schemaPath.startsWith('http');

  const [oldFile, newFile] = await Promise.all([
    endpoint
      ? printSchemaFromEndpoint(endpoint)
      : loadFile({
          ref: schemaRef,
          path: schemaPath,
        }),
    isNewSchemaUrl
      ? printSchemaFromEndpoint(schemaPath)
      : loadFile({
          path: schemaPath,
          ref,
          workspace,
        }),
  ]);

  core.info('Got both sources');

  let oldSchema: GraphQLSchema;
  let newSchema: GraphQLSchema;
  let sources: { new: Source; old: Source };

  if (extname(schemaPath.toLowerCase()) === '.json') {
    oldSchema = endpoint ? buildSchema(oldFile) : buildClientSchema(JSON.parse(oldFile));
    newSchema = buildClientSchema(JSON.parse(newFile));

    sources = {
      old: new Source(printSchema(oldSchema), endpoint || `${schemaRef}:${schemaPath}`),
      new: new Source(printSchema(newSchema), schemaPath),
    };
  } else {
    sources = {
      old: new Source(oldFile, endpoint || `${schemaRef}:${schemaPath}`),
      new: new Source(newFile, schemaPath),
    };

    oldSchema = produceSchema(sources.old);
    newSchema = produceSchema(sources.new);
  }

  const schemas = {
    old: oldSchema,
    new: newSchema,
  };

  core.info(`Built both schemas`);

  core.info(`Start comparing schemas`);

  const action = await diff({
    path: schemaPath,
    schemas,
    sources,
    rules,
    config,
  });

  let conclusion = action.conclusion;
  let annotations = action.annotations || [];
  const changes = action.changes || [];

  const groupedChanges = splitChangesIntoGroups(changes);
  core.setOutput('changes', String(changes.length || 0));
  core.setOutput(
    'breaking-changes',
    groupedChanges.breaking.map(c => c.message),
  );
  core.setOutput(
    'dangerous-changes',
    groupedChanges.dangerous.map(c => c.message),
  );
  core.setOutput(
    'safe-changes',
    groupedChanges.safe.map(c => c.message),
  );

  const hasApprovedBreakingChangeLabel = pullRequest?.labels?.some(
    (label: any) => label.name === approveLabel,
  );

  // Tells users how the approve label relates to the result
  let approveLabelNote: string | undefined;

  // Force Success when failOnBreaking is disabled
  if (
    (failOnBreaking === false || hasApprovedBreakingChangeLabel) &&
    conclusion === CheckConclusion.Failure
  ) {
    core.info('FailOnBreaking disabled. Forcing SUCCESS');
    conclusion = CheckConclusion.Success;

    if (hasApprovedBreakingChangeLabel) {
      approveLabelNote = `Breaking changes were approved with the \`${approveLabel}\` label.`;
    }
  } else if (conclusion === CheckConclusion.Failure && pullRequest) {
    approveLabelNote = `If these breaking changes are expected, add the \`${approveLabel}\` label to pull request #${pullRequest.number} and re-run this check.`;
  }

  const title =
    conclusion === CheckConclusion.Failure
      ? 'Something is wrong with your schema.' + seeCheckURL // add Check URL to navigate users to Check from action.
      : 'Everything looks good';
  core.info(`Conclusion: ${conclusion}`);

  // Action Check is disabled
  if (checkId === null) {
    core.info('Github Action Check is disabled, use outputs to determine errors');
    if (conclusion === CheckConclusion.Failure) {
      // There is no check summary to carry the note, so the failure message has to
      core.setFailed([title, approveLabelNote].filter(Boolean).join(' '));
    }
    return;
  }

  if (useAnnotations === false || isNewSchemaUrl) {
    core.info(`Anotations are disabled. Skipping annotations...`);
    annotations = [];
  } else if (annotationLevel !== AnnotationFilterLevel.All) {
    annotations = annotations.filter(annotation =>
      annotationLevel === AnnotationFilterLevel.Breaking
        ? annotation.annotation_level === AnnotationLevel.Failure
        : annotation.annotation_level !== AnnotationLevel.Notice,
    );
  }
  const summary = createSummary(changes, 100, false, approveLabelNote);
  try {
    return await updateCheckRun(octokit, checkId, {
      conclusion,
      output: { title, summary, annotations },
    });
  } catch (e: any) {
    // Error
    core.error(e.message || e);

    const title = 'Invalid config. Failed to add annotation';

    await updateCheckRun(octokit, checkId, {
      conclusion: CheckConclusion.Failure,
      output: { title, summary: title, annotations: [] },
    });

    return core.setFailed(title);
  }
}
