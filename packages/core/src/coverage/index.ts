import {
  ASTVisitor,
  FieldNode,
  getNamedType,
  GraphQLError,
  GraphQLNamedType,
  GraphQLSchema,
  isInputObjectType,
  isInterfaceType,
  isObjectType,
  Source,
  TypeInfo,
  visit,
  visitWithTypeInfo,
  type GraphQLInputObjectType,
} from 'graphql';
import { readDocument } from '../ast/document.js';
import { isForIntrospection, isPrimitive } from '../utils/graphql.js';

export interface Location {
  start: number;
  end: number;
}

export interface ArgumentCoverage {
  hits: number;
  fieldsCount: number;
  fieldsCountCovered: number;
  locations: {
    [name: string]: Array<Location>;
  };
}

export interface TypeChildCoverage {
  hits: number;
  fieldsCount: number;
  fieldsCountCovered: number;
  locations: {
    [name: string]: Array<Location>;
  };
  children: {
    [name: string]: ArgumentCoverage;
  };
}

export interface TypeCoverage {
  hits: number;
  fieldsCount: number;
  fieldsCountCovered: number;
  type: GraphQLNamedType;
  children: {
    [name: string]: TypeChildCoverage;
  };
}

export interface InputFieldCoverage {
  hits: number;
  locations: {
    [name: string]: Array<Location>;
  };
}

/**
 * Hits count input object fields written as literal values in documents
 * (arguments and variable default values). Fields passed through variables are not counted.
 */
export interface InputTypeCoverage {
  hits: number;
  fieldsCount: number;
  fieldsCountCovered: number;
  type: GraphQLInputObjectType;
  children: {
    [name: string]: InputFieldCoverage;
  };
}

export interface SchemaCoverage {
  sources: Source[];
  types: {
    [typename: string]: TypeCoverage;
  };
  inputTypes: {
    [typename: string]: InputTypeCoverage;
  };
  stats: {
    numTypes: number;
    numTypesCoveredFully: number;
    numTypesCovered: number;
    numFields: number;
    numQueries: number;
    numCoveredQueries: number;
    numMutations: number;
    numCoveredMutations: number;
    numSubscriptions: number;
    numCoveredSubscriptions: number;
    numFieldsCovered: number;
    numFiledsCovered: number; // @deprecated will be removed in next major version
    // Input stats count input object fields written as literal values only
    numInputTypes: number;
    numInputTypesCovered: number;
    numInputTypesCoveredFully: number;
    numInputFields: number;
    numInputFieldsCovered: number;
  };
}

export interface InvalidDocument {
  source: Source;
  errors: ReadonlyArray<GraphQLError>;
}

export function coverage(schema: GraphQLSchema, sources: Source[]): SchemaCoverage {
  const coverage: SchemaCoverage = {
    sources,
    types: {},
    inputTypes: {},
    stats: {
      numTypes: 0,
      numTypesCoveredFully: 0,
      numTypesCovered: 0,
      numFields: 0,
      numFieldsCovered: 0,
      numFiledsCovered: 0,
      numQueries: 0,
      numCoveredQueries: 0,
      numMutations: 0,
      numCoveredMutations: 0,
      numSubscriptions: 0,
      numCoveredSubscriptions: 0,
      numInputTypes: 0,
      numInputTypesCovered: 0,
      numInputTypesCoveredFully: 0,
      numInputFields: 0,
      numInputFieldsCovered: 0,
    },
  };
  const typeMap = schema.getTypeMap();
  const typeInfo = new TypeInfo(schema);
  const visitor: (source: Source) => ASTVisitor = source => ({
    Field(node: FieldNode) {
      const fieldDef = typeInfo.getFieldDef();
      const parent = typeInfo.getParentType();

      if (
        parent?.name &&
        !isForIntrospection(parent.name) &&
        fieldDef?.name &&
        // Skips the introspection meta-fields `__typename`, `__schema` and `__type`,
        // which are not part of the schema's own fields
        !fieldDef.name.startsWith('__')
      ) {
        const sourceName = source.name;
        const typeCoverage = coverage.types[parent.name];
        const fieldCoverage = typeCoverage.children[fieldDef.name];
        const locations = fieldCoverage.locations[sourceName];

        typeCoverage.hits++;
        fieldCoverage.hits++;

        if (node.loc) {
          fieldCoverage.locations[sourceName] = [node.loc, ...(locations || [])];
        }

        if (node.arguments) {
          for (const argNode of node.arguments) {
            const argCoverage = fieldCoverage.children[argNode.name.value];

            argCoverage.hits++;

            if (argNode.loc) {
              argCoverage.locations[sourceName] = [
                argNode.loc!,
                ...(argCoverage.locations[sourceName] || []),
              ];
            }
          }
        }
      }
    },
    // TypeInfo tracks input types through literal values, so the parent input type is found for:
    // - argument: `search(filter: { term: "a" })` → SearchFilter.term
    // - nested object: `{ range: { from: 1 } }` → Range.from
    // - list of objects: `[{ term: "a" }]` → SearchFilter.term
    // - variable default value: `($filter: SearchFilter = { term: "a" })` → SearchFilter.term
    ObjectField(node): void {
      const parent = getNamedType(typeInfo.getParentInputType());

      if (!isInputObjectType(parent)) {
        return;
      }

      if (!parent.getFields()[node.name.value]) {
        return;
      }

      const inputTypeCoverage = coverage.inputTypes[parent.name];
      const inputFieldCoverage = inputTypeCoverage.children[node.name.value];

      inputTypeCoverage.hits++;
      inputFieldCoverage.hits++;

      if (node.loc) {
        inputFieldCoverage.locations[source.name] = [
          node.loc,
          ...(inputFieldCoverage.locations[source.name] || []),
        ];
      }
    },
  });

  for (const typename in typeMap) {
    if (!isForIntrospection(typename) && !isPrimitive(typename)) {
      const type = typeMap[typename];

      if (isObjectType(type) || isInterfaceType(type)) {
        const typeCoverage: TypeCoverage = {
          hits: 0,
          fieldsCount: 0,
          fieldsCountCovered: 0,
          type,
          children: {},
        };

        const fieldMap = type.getFields();

        for (const fieldname in fieldMap) {
          const field = fieldMap[fieldname];

          typeCoverage.children[field.name] = {
            hits: 0,
            fieldsCount: 0,
            fieldsCountCovered: 0,
            locations: {},
            children: {},
          };

          for (const arg of field.args) {
            typeCoverage.children[field.name].children[arg.name] = {
              hits: 0,
              fieldsCount: 0,
              fieldsCountCovered: 0,
              locations: {},
            };
          }
        }

        coverage.types[type.name] = typeCoverage;
      }

      if (isInputObjectType(type)) {
        const inputTypeCoverage: InputTypeCoverage = {
          hits: 0,
          fieldsCount: 0,
          fieldsCountCovered: 0,
          type,
          children: {},
        };

        for (const fieldname in type.getFields()) {
          inputTypeCoverage.children[fieldname] = {
            hits: 0,
            locations: {},
          };
        }

        coverage.inputTypes[type.name] = inputTypeCoverage;
      }
    }
  }

  const documents = coverage.sources.map(readDocument);

  for (const [i, doc] of documents.entries()) {
    const source = coverage.sources[i];
    for (const op of doc.operations) {
      visit(op.node, visitWithTypeInfo(typeInfo, visitor(source)));
    }
    for (const fr of doc.fragments) {
      visit(fr.node, visitWithTypeInfo(typeInfo, visitor(source)));
    }
  }

  for (const key in coverage.types) {
    const me = coverage.types[key];
    processStats(me);

    const fields = Object.values(me.children);
    const coveredFieldCount = fields.filter(field => field.hits > 0).length;

    if (me.type === schema.getQueryType()) {
      coverage.stats.numQueries += fields.length;
      coverage.stats.numCoveredQueries += coveredFieldCount;
    }
    if (me.type === schema.getMutationType()) {
      coverage.stats.numMutations += fields.length;
      coverage.stats.numCoveredMutations += coveredFieldCount;
    }
    if (me.type === schema.getSubscriptionType()) {
      coverage.stats.numSubscriptions += fields.length;
      coverage.stats.numCoveredSubscriptions += coveredFieldCount;
    }

    coverage.stats.numTypes++;
    if (me.fieldsCountCovered > 0) coverage.stats.numTypesCovered++;
    if (me.fieldsCount === me.fieldsCountCovered) coverage.stats.numTypesCoveredFully++;
    coverage.stats.numFields += me.fieldsCount;
    coverage.stats.numFieldsCovered += me.fieldsCountCovered;
    coverage.stats.numFiledsCovered = coverage.stats.numFieldsCovered;
  }

  for (const inputTypeCoverage of Object.values(coverage.inputTypes)) {
    const inputFields = Object.values(inputTypeCoverage.children);

    inputTypeCoverage.fieldsCount = inputFields.length;
    inputTypeCoverage.fieldsCountCovered = inputFields.filter(field => field.hits > 0).length;

    coverage.stats.numInputTypes++;
    if (inputTypeCoverage.fieldsCountCovered > 0) {
      coverage.stats.numInputTypesCovered++;
    }
    if (inputTypeCoverage.fieldsCount === inputTypeCoverage.fieldsCountCovered) {
      coverage.stats.numInputTypesCoveredFully++;
    }
    coverage.stats.numInputFields += inputTypeCoverage.fieldsCount;
    coverage.stats.numInputFieldsCovered += inputTypeCoverage.fieldsCountCovered;
  }

  return coverage;
}

function processStats(me: TypeCoverage | TypeChildCoverage) {
  const children = me.children;
  if (children) {
    for (const k in children) {
      const ch = children[k];

      if ((ch as TypeChildCoverage).children !== undefined) {
        processStats(ch as TypeChildCoverage);
        me.fieldsCount += ch.fieldsCount;
        me.fieldsCountCovered += ch.fieldsCountCovered;
      }

      me.fieldsCount++;
      if (ch.hits > 0) {
        me.fieldsCountCovered++;
      }
    }
  }
}
