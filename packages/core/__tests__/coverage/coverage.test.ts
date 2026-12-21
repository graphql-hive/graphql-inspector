import { buildSchema, getIntrospectionQuery, parse, print, Source } from 'graphql';
import { coverage } from '../../src/index.js';

describe('coverage', () => {
  const schema = buildSchema(/* GraphQL */ `
    interface Identifiable {
      id: ID
      createdAt: Int
    }

    type Post implements Identifiable {
      id: ID
      createdAt: Int
      title: String
      author: String
    }

    type Query {
      post: Post
      posts: [Post!]
      objectById(id: ID!, unused: String): Identifiable
    }

    type Mutation {
      submitPost(title: String!, author: String!): Post!
      removePost(id: Int!): Post!
    }

    schema {
      query: Query
      mutation: Mutation
    }
  `);

  test('basic', () => {
    const doc = parse(/* GraphQL */ `
      query getPost {
        post {
          id
          __typename
          title
        }
      }

      query getObjectById {
        objectById(id: 2) {
          id
          ... on Post {
            title
            createdAt
          }
        }
      }

      mutation submitPost {
        submitPost(title: "Random", author: "More random") {
          id
        }
      }

      mutation removePost {
        removePost(id: 1)
      }
    `);

    const results = coverage(schema, [new Source(print(doc))]);

    // Query
    expect(results.types.Query.hits).toEqual(2);
    expect(results.types.Query.children.posts.hits).toEqual(0);
    expect(results.types.Query.children.post.hits).toEqual(1);
    expect(results.types.Query.children.objectById.hits).toEqual(1);
    expect(results.types.Query.children.objectById.children.id.hits).toEqual(1);
    expect(results.types.Query.children.objectById.children.unused.hits).toEqual(0);
    // Post
    expect(results.types.Post.hits).toEqual(5);
    expect(results.types.Post.children.id.hits).toEqual(2);
    expect(results.types.Post.children.title.hits).toEqual(2);
    expect(results.types.Post.children.author.hits).toEqual(0);
    expect(results.types.Post.children.createdAt.hits).toEqual(1);
    // Identifiable
    expect(results.types.Identifiable.hits).toEqual(1);
    expect(results.types.Identifiable.children.id.hits).toEqual(1);
    expect(results.types.Identifiable.children.createdAt.hits).toEqual(0);
    // Mutation
    expect(results.types.Mutation.hits).toEqual(2);
    expect(results.types.Mutation.children.submitPost.hits).toEqual(1);
    expect(results.types.Mutation.children.submitPost.children.title.hits).toEqual(1);
    expect(results.types.Mutation.children.submitPost.children.author.hits).toEqual(1);

    // stats
    expect(results.stats.numTypes).toEqual(4);
    expect(results.stats.numTypesCovered).toEqual(4);
    expect(results.stats.numTypesCoveredFully).toEqual(1);
    expect(results.stats.numFields).toEqual(16);
    expect(results.stats.numFiledsCovered).toEqual(12);
    expect(results.stats.numQueries).toEqual(3);
    expect(results.stats.numCoveredQueries).toEqual(2);
    expect(results.stats.numMutations).toEqual(2);
    expect(results.stats.numCoveredMutations).toEqual(2);
  });

  test('no coverage', () => {
    const results = coverage(schema, []);

    // Query
    expect(results.types.Query.hits).toEqual(0);
    expect(results.types.Query.children.posts.hits).toEqual(0);
    expect(results.types.Query.children.post.hits).toEqual(0);
    expect(results.types.Query.children.objectById.hits).toEqual(0);
    expect(results.types.Query.children.objectById.children.id.hits).toEqual(0);
    expect(results.types.Query.children.objectById.children.unused.hits).toEqual(0);
    // Post
    expect(results.types.Post.hits).toEqual(0);
    expect(results.types.Post.children.id.hits).toEqual(0);
    expect(results.types.Post.children.title.hits).toEqual(0);
    expect(results.types.Post.children.author.hits).toEqual(0);
    expect(results.types.Post.children.createdAt.hits).toEqual(0);
    // Identifiable
    expect(results.types.Identifiable.hits).toEqual(0);
    expect(results.types.Identifiable.children.id.hits).toEqual(0);
    expect(results.types.Identifiable.children.createdAt.hits).toEqual(0);
    // Mutation
    expect(results.types.Mutation.hits).toEqual(0);
    expect(results.types.Mutation.children.submitPost.hits).toEqual(0);
    expect(results.types.Mutation.children.submitPost.children.title.hits).toEqual(0);
    expect(results.types.Mutation.children.submitPost.children.author.hits).toEqual(0);

    // Stats
    expect(results.stats.numTypes).toEqual(4);
    expect(results.stats.numTypesCovered).toEqual(0);
    expect(results.stats.numTypesCoveredFully).toEqual(0);
    expect(results.stats.numFields).toEqual(16);
    expect(results.stats.numFiledsCovered).toEqual(0);
    expect(results.stats.numQueries).toEqual(3);
    expect(results.stats.numCoveredQueries).toEqual(0);
    expect(results.stats.numSubscriptions).toEqual(0);
    expect(results.stats.numCoveredSubscriptions).toEqual(0);
    expect(results.stats.numMutations).toEqual(2);
    expect(results.stats.numCoveredMutations).toEqual(0);
  });

  test('introspection', () => {
    const introspectionQuery = getIntrospectionQuery();
    expect(() => coverage(schema, [new Source(introspectionQuery)])).not.toThrowError();
  });

  test('counts each covered root field once across repeated selections', () => {
    const repeatedSchema = buildSchema(/* GraphQL */ `
      type Query {
        a(id: ID!): Int
        b: Int
      }

      type Mutation {
        m: Int
        n: Int
      }
    `);

    const { stats } = coverage(repeatedSchema, [
      new Source('{ a }'),
      new Source('{ a }'),
      new Source('query X { a }'),
      new Source('query XX { b }'),
      new Source('mutation { m }'),
      new Source('mutation Y { m }'),
    ]);

    expect(stats.numQueries).toEqual(2);
    expect(stats.numCoveredQueries).toEqual(2);
    expect(stats.numMutations).toEqual(2);
    expect(stats.numCoveredMutations).toEqual(1);
  });

  test('uses the root operation type names configured in the schema', () => {
    const customRootSchema = buildSchema(/* GraphQL */ `
      schema {
        query: RootQuery
        mutation: RootMutation
      }

      type RootQuery {
        a: Int
        b: Int
      }

      type RootMutation {
        m: Int
      }
    `);

    const { stats } = coverage(customRootSchema, [
      new Source('{ a }'),
      new Source('mutation { m }'),
    ]);

    expect(stats.numQueries).toEqual(2);
    expect(stats.numCoveredQueries).toEqual(1);
    expect(stats.numMutations).toEqual(1);
    expect(stats.numCoveredMutations).toEqual(1);
  });

  test('skips meta fields:  __type, __typename and __schema', () => {
    const typeSchema = buildSchema(/* GraphQL */ `
      type Query {
        a: Int
      }
    `);
    const doc = parse(/* GraphQL */ `
      query {
        a
        __typename
        __schema {
          queryType {
            name
          }
        }
        __type(name: "Query") {
          name
        }
      }
    `);
    const source = new Source(print(doc));

    expect(() => coverage(typeSchema, [source])).not.toThrowError();
    expect(coverage(typeSchema, [source]).types.Query.children.a.hits).toEqual(1);
  });

  describe('input types', () => {
    const inputSchema = buildSchema(/* GraphQL */ `
      input SearchFilter {
        term: String
        archived: Boolean
        range: DateRange
      }

      input DateRange {
        from: Int
        to: Int
      }

      type Query {
        search(filter: SearchFilter): Int
        searchMany(filters: [SearchFilter!]): Int
      }
    `);

    test('counts input fields written as literal arguments', () => {
      const issueSchema = buildSchema(/* GraphQL */ `
        input SearchFilter {
          term: String
          archived: Boolean
        }

        type Query {
          search(filter: SearchFilter): Int
        }
      `);

      const results = coverage(issueSchema, [
        new Source('{ search(filter: { term: "hello" }) }', 'search.graphql'),
      ]);

      expect(results.inputTypes.SearchFilter.hits).toEqual(1);
      expect(results.inputTypes.SearchFilter.children.term.hits).toEqual(1);
      expect(
        results.inputTypes.SearchFilter.children.term.locations['search.graphql'],
      ).toHaveLength(1);
      expect(results.inputTypes.SearchFilter.children.archived.hits).toEqual(0);
      expect(results.inputTypes.SearchFilter.fieldsCount).toEqual(2);
      expect(results.inputTypes.SearchFilter.fieldsCountCovered).toEqual(1);
      expect(results.stats.numInputTypes).toEqual(1);
      expect(results.stats.numInputTypesCovered).toEqual(1);
      expect(results.stats.numInputTypesCoveredFully).toEqual(0);
      expect(results.stats.numInputFields).toEqual(2);
      expect(results.stats.numInputFieldsCovered).toEqual(1);
    });

    test('ignores unknown input fields named after Object.prototype keys', () => {
      expect(() =>
        coverage(inputSchema, [new Source('{ search(filter: { toString: "a" }) }')]),
      ).not.toThrow();
      expect(() =>
        coverage(inputSchema, [new Source('{ search(filter: { __proto__: "a" }) }')]),
      ).not.toThrow();
    });

    test('counts nested input objects', () => {
      const results = coverage(inputSchema, [
        new Source('{ search(filter: { term: "a", range: { from: 1 } }) }'),
      ]);

      expect(results.inputTypes.SearchFilter.children.term.hits).toEqual(1);
      expect(results.inputTypes.SearchFilter.children.range.hits).toEqual(1);
      expect(results.inputTypes.SearchFilter.children.archived.hits).toEqual(0);
      expect(results.inputTypes.DateRange.children.from.hits).toEqual(1);
      expect(results.inputTypes.DateRange.children.to.hits).toEqual(0);
    });

    test('counts each object in a list of input objects', () => {
      const results = coverage(inputSchema, [
        new Source('{ searchMany(filters: [{ term: "a" }, { term: "b", archived: true }]) }'),
      ]);

      expect(results.inputTypes.SearchFilter.hits).toEqual(3);
      expect(results.inputTypes.SearchFilter.children.term.hits).toEqual(2);
      expect(results.inputTypes.SearchFilter.children.archived.hits).toEqual(1);
      expect(results.inputTypes.SearchFilter.children.range.hits).toEqual(0);
    });

    test('counts input fields in variable default values', () => {
      const results = coverage(inputSchema, [
        new Source(
          'query ($filter: SearchFilter = { archived: false }) { search(filter: $filter) }',
        ),
      ]);

      expect(results.inputTypes.SearchFilter.children.archived.hits).toEqual(1);
      expect(results.inputTypes.SearchFilter.children.term.hits).toEqual(0);
    });

    test('does not count input fields passed through variables', () => {
      const results = coverage(inputSchema, [
        new Source('query ($filter: SearchFilter) { search(filter: $filter) }'),
      ]);

      expect(results.types.Query.children.search.children.filter.hits).toEqual(1);
      expect(results.inputTypes.SearchFilter.hits).toEqual(0);
      expect(results.inputTypes.SearchFilter.fieldsCountCovered).toEqual(0);
      expect(results.stats.numInputFieldsCovered).toEqual(0);
    });
  });
});
