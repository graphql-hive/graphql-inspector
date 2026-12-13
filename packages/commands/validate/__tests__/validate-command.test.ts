import { relative } from 'path';
import { buildSchema, parse } from 'graphql';
import type { Mock, MockInstance } from 'vitest';
import yargs from 'yargs';
import { mockCommand } from '@graphql-inspector/commands';
import { mockLogger, unmockLogger } from '@graphql-inspector/logger';
import createCommand from '../src/index.js';

const schema = buildSchema(/* GraphQL */ `
  type Post {
    id: ID
    title: String
    createdAt: String
    modifiedAt: String
    deprecatedTitle: String @deprecated(reason: "Will be deleted")
  }

  type Query {
    post: Post!
  }
`);

const operation = parse(/* GraphQL */ `
  query post {
    post {
      id
      title
      createdAtSomePoint
    }
  }
`);

const validate = createCommand({
  config: {
    commands: [],
    loaders: [],
  },
  loaders: {
    async loadSchema() {
      return schema;
    },
    async loadDocuments() {
      return [
        {
          document: operation,
          location: 'document.graphql',
        },
        {
          document: operation,
          location: 'document2.graphql',
        },
        {
          document: parse(/* GraphQL */ `
            query post {
              post {
                id
                title
              }
            }
          `),
          location: 'valid-document.graphql',
        },
        {
          document: parse(/* GraphQL */ `
            query post {
              post {
                deprecatedTitle
              }
            }
          `),
          location: 'with-deprecated-only.graphql',
        },
      ];
    },
  },
});

describe('validate', () => {
  let spyReporter: Mock<(msg: string) => void>;
  let spyProcessExit: MockInstance<typeof process.exit>;
  let spyProcessCwd: MockInstance;

  beforeEach(() => {
    spyProcessExit = vi.spyOn(process, 'exit').mockImplementation(() => undefined as never);
    spyProcessCwd = vi.spyOn(process, 'cwd').mockImplementation(() => __dirname);
    spyReporter = vi.fn();
    mockLogger(spyReporter);
  });

  afterEach(() => {
    spyProcessExit.mockRestore();
    spyProcessCwd.mockRestore();
    spyReporter.mockRestore();
    unmockLogger();
    yargs();
  });

  test('should load graphql files', async () => {
    await mockCommand(validate, 'validate "*.graphql" schema.graphql');

    expect(spyReporter).toHaveBeenCalledNormalized('Detected 2 invalid documents:');
    expect(spyReporter).toHaveBeenCalledNormalized('document.graphql:');
    expect(spyReporter).toHaveBeenCalledNormalized(
      'Cannot query field createdAtSomePoint on type Post',
    );
    expect(spyReporter).not.toHaveBeenCalledNormalized('All documents are valid');
  });

  test('should allow to filter results by file paths', async () => {
    await mockCommand(validate, 'validate "*.graphql" schema.graphql --filter document2.graphql');

    expect(spyReporter).not.toHaveBeenCalledNormalized('document.graphql:');
    expect(spyReporter).toHaveBeenCalledNormalized('document2.graphql:');
  });

  test('should allow to show relative paths', async () => {
    await mockCommand(validate, 'validate "*.graphql" schema.graphql --relativePaths');

    expect(spyReporter).toHaveBeenCalledNormalized(
      `in ${relative(process.cwd(), 'document.graphql')}:`,
    );
  });

  test('should allow for silent mode', async () => {
    await mockCommand(validate, 'validate "*.graphql" schema.graphql --silent');

    expect(spyReporter).not.toHaveBeenCalledNormalized('document.graphql:');
  });

  test('should log deprecation when file has only deprecation', async () => {
    await mockCommand(validate, 'validate "*.graphql" schema.graphql');

    expect(spyReporter).toHaveBeenCalledNormalized('in with-deprecated-only.graphql');
    expect(spyReporter).toHaveBeenCalledNormalized(
      'The field Post.deprecatedTitle is deprecated. Will be deleted',
    );
  });

  test('should not log deprecation header for file with only errors', async () => {
    await mockCommand(validate, 'validate "*.graphql" schema.graphql');

    const documentHeaders = spyReporter.mock.calls.filter(([message]) =>
      String(message).includes('in document.graphql:'),
    );
    expect(documentHeaders).toHaveLength(1);
  });
});
