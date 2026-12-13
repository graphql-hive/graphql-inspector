import {
  GraphQLArgument,
  GraphQLDeprecatedDirective,
  GraphQLField,
  GraphQLInterfaceType,
  GraphQLObjectType,
} from 'graphql';
import { getDefaultValue, safeChangeForInputValue } from '../../utils/graphql.js';
import { fmt, safeString } from '../../utils/string.js';
import {
  Change,
  ChangeType,
  CriticalityLevel,
  FieldArgumentDefaultChangedChange,
  FieldArgumentDeprecationAddedChange,
  FieldArgumentDeprecationReasonAddedChange,
  FieldArgumentDeprecationReasonChangedChange,
  FieldArgumentDeprecationReasonRemovedChange,
  FieldArgumentDeprecationRemovedChange,
  FieldArgumentDescriptionChangedChange,
  FieldArgumentTypeChangedChange,
} from './change.js';

function buildFieldArgumentDescriptionChangedMessage(
  args: FieldArgumentDescriptionChangedChange['meta'],
): string {
  if (args.oldDescription === null && args.newDescription !== null) {
    return `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' description '${fmt(args.newDescription)}' was added`;
  }
  if (args.newDescription === null && args.oldDescription !== null) {
    return `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' description '${fmt(args.oldDescription)}' was removed`;
  }
  return `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' description changed from '${fmt(args.oldDescription ?? '')}' to '${fmt(args.newDescription ?? '')}'`;
}

export function fieldArgumentDescriptionChangedFromMeta(
  args: FieldArgumentDescriptionChangedChange,
) {
  return {
    type: ChangeType.FieldArgumentDescriptionChanged,
    criticality: {
      level: CriticalityLevel.NonBreaking,
    },
    message: buildFieldArgumentDescriptionChangedMessage(args.meta),
    meta: args.meta,
    path: [args.meta.typeName, args.meta.fieldName, args.meta.argumentName].join('.'),
  } as const;
}

export function fieldArgumentDescriptionChanged(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  oldArg: GraphQLArgument | null,
  newArg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentDescriptionChanged> {
  return fieldArgumentDescriptionChangedFromMeta({
    type: ChangeType.FieldArgumentDescriptionChanged,
    meta: {
      typeName: type.name,
      fieldName: field.name,
      argumentName: newArg.name,
      oldDescription: oldArg?.description ?? null,
      newDescription: newArg.description ?? null,
    },
  });
}

function buildFieldArgumentDefaultChangedMessage(
  args: FieldArgumentDefaultChangedChange['meta'],
): string {
  return args.oldDefaultValue === undefined
    ? `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' default value '${args.newDefaultValue}' was added`
    : `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' default value changed from '${args.oldDefaultValue}' to '${args.newDefaultValue}'`;
}

const fieldArgumentDefaultChangedCriticalityDangerousReason =
  'Changing the default value for an argument may change the runtime behaviour of a field if it was never provided.';

export function fieldArgumentDefaultChangedFromMeta(args: FieldArgumentDefaultChangedChange) {
  return {
    type: ChangeType.FieldArgumentDefaultChanged,
    criticality: {
      level: CriticalityLevel.Dangerous,
      reason: fieldArgumentDefaultChangedCriticalityDangerousReason,
    },
    message: buildFieldArgumentDefaultChangedMessage(args.meta),
    meta: args.meta,
    path: [args.meta.typeName, args.meta.fieldName, args.meta.argumentName].join('.'),
  } as const;
}

export function fieldArgumentDefaultChanged(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  oldArg: GraphQLArgument | null,
  newArg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentDefaultChanged> {
  const meta: FieldArgumentDefaultChangedChange['meta'] = {
    typeName: type.name,
    fieldName: field.name,
    argumentName: newArg.name,
  };

  const oldDefaultValue = oldArg === null ? undefined : getDefaultValue(oldArg);
  const newDefaultValue = getDefaultValue(newArg);

  if (oldDefaultValue !== undefined) {
    meta.oldDefaultValue = safeString(oldDefaultValue);
  }
  if (newDefaultValue !== undefined) {
    meta.newDefaultValue = safeString(newDefaultValue);
  }

  return fieldArgumentDefaultChangedFromMeta({
    type: ChangeType.FieldArgumentDefaultChanged,
    meta,
  });
}

function buildFieldArgumentTypeChangedMessage(
  args: FieldArgumentTypeChangedChange['meta'],
): string {
  return `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' changed type from '${args.oldArgumentType}' to '${args.newArgumentType}'`;
}

const fieldArgumentTypeChangedCriticalityNonBreakingReason = `Changing an input field from non-null to null is considered non-breaking.`;
const fieldArgumentTypeChangedCriticalityBreakingReason = `Changing the type of a field's argument can cause existing queries that use this argument to error.`;

export function fieldArgumentTypeChangedFromMeta(args: FieldArgumentTypeChangedChange) {
  return {
    type: ChangeType.FieldArgumentTypeChanged,
    criticality: args.meta.isSafeArgumentTypeChange
      ? {
          level: CriticalityLevel.NonBreaking,
          reason: fieldArgumentTypeChangedCriticalityNonBreakingReason,
        }
      : {
          level: CriticalityLevel.Breaking,
          reason: fieldArgumentTypeChangedCriticalityBreakingReason,
        },
    message: buildFieldArgumentTypeChangedMessage(args.meta),
    meta: args.meta,
    path: [args.meta.typeName, args.meta.fieldName, args.meta.argumentName].join('.'),
  } as const;
}

export function fieldArgumentTypeChanged(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  oldArg: GraphQLArgument | null,
  newArg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentTypeChanged> {
  const meta: FieldArgumentTypeChangedChange['meta'] = {
    typeName: type.name,
    fieldName: field.name,
    argumentName: newArg.name,
    oldArgumentType: oldArg?.type.toString() ?? '',
    newArgumentType: newArg.type.toString(),
    isSafeArgumentTypeChange: !oldArg || safeChangeForInputValue(oldArg.type, newArg.type),
  };

  const defaultValue = getDefaultValue(newArg);

  if (defaultValue !== undefined) {
    meta.newDefaultValue = safeString(defaultValue);
  }

  return fieldArgumentTypeChangedFromMeta({
    type: ChangeType.FieldArgumentTypeChanged,
    meta,
  });
}

function fieldArgumentDeprecationPath(meta: {
  typeName: string;
  fieldName: string;
  argumentName: string;
}) {
  return [
    meta.typeName,
    meta.fieldName,
    meta.argumentName,
    `@${GraphQLDeprecatedDirective.name}`,
  ].join('.');
}

function buildFieldArgumentDeprecatedAddedMessage(
  args: FieldArgumentDeprecationAddedChange['meta'],
): string {
  return `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' is deprecated`;
}

export function fieldArgumentDeprecationAddedFromMeta(args: FieldArgumentDeprecationAddedChange) {
  return {
    type: ChangeType.FieldArgumentDeprecationAdded,
    criticality: {
      level: CriticalityLevel.NonBreaking,
    },
    message: buildFieldArgumentDeprecatedAddedMessage(args.meta),
    meta: args.meta,
    path: fieldArgumentDeprecationPath(args.meta),
  } as const;
}

export function fieldArgumentDeprecationAdded(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  arg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentDeprecationAdded> {
  return fieldArgumentDeprecationAddedFromMeta({
    type: ChangeType.FieldArgumentDeprecationAdded,
    meta: {
      typeName: type.name,
      fieldName: field.name,
      argumentName: arg.name,
      deprecationReason: arg.deprecationReason ?? '',
    },
  });
}

export function fieldArgumentDeprecationRemovedFromMeta(
  args: FieldArgumentDeprecationRemovedChange,
) {
  return {
    type: ChangeType.FieldArgumentDeprecationRemoved,
    criticality: {
      level: CriticalityLevel.NonBreaking,
    },
    message: `Argument '${args.meta.typeName}.${args.meta.fieldName}(${args.meta.argumentName}:)' is no longer deprecated`,
    meta: args.meta,
    path: fieldArgumentDeprecationPath(args.meta),
  } as const;
}

export function fieldArgumentDeprecationRemoved(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  arg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentDeprecationRemoved> {
  return fieldArgumentDeprecationRemovedFromMeta({
    type: ChangeType.FieldArgumentDeprecationRemoved,
    meta: {
      typeName: type.name,
      fieldName: field.name,
      argumentName: arg.name,
    },
  });
}

function buildFieldArgumentDeprecationReasonChangedMessage(
  args: FieldArgumentDeprecationReasonChangedChange['meta'],
): string {
  const oldReason = fmt(args.oldDeprecationReason);
  const newReason = fmt(args.newDeprecationReason);
  return `Deprecation reason on argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' has changed from '${oldReason}' to '${newReason}'`;
}

export function fieldArgumentDeprecationReasonChangedFromMeta(
  args: FieldArgumentDeprecationReasonChangedChange,
) {
  return {
    type: ChangeType.FieldArgumentDeprecationReasonChanged,
    criticality: {
      level: CriticalityLevel.NonBreaking,
    },
    message: buildFieldArgumentDeprecationReasonChangedMessage(args.meta),
    meta: args.meta,
    path: fieldArgumentDeprecationPath(args.meta),
  } as const;
}

export function fieldArgumentDeprecationReasonChanged(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  oldArg: GraphQLArgument,
  newArg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentDeprecationReasonChanged> {
  return fieldArgumentDeprecationReasonChangedFromMeta({
    type: ChangeType.FieldArgumentDeprecationReasonChanged,
    meta: {
      argumentName: newArg.name,
      fieldName: field.name,
      typeName: type.name,
      newDeprecationReason: newArg.deprecationReason ?? '',
      oldDeprecationReason: oldArg.deprecationReason ?? '',
    },
  });
}

function buildFieldArgumentDeprecationReasonAddedMessage(
  args: FieldArgumentDeprecationReasonAddedChange['meta'],
): string {
  const reason = fmt(args.addedDeprecationReason);
  return `Argument '${args.typeName}.${args.fieldName}(${args.argumentName}:)' has deprecation reason '${reason}'`;
}

export function fieldArgumentDeprecationReasonAddedFromMeta(
  args: FieldArgumentDeprecationReasonAddedChange,
) {
  return {
    type: ChangeType.FieldArgumentDeprecationReasonAdded,
    criticality: {
      level: CriticalityLevel.NonBreaking,
    },
    message: buildFieldArgumentDeprecationReasonAddedMessage(args.meta),
    meta: args.meta,
    path: fieldArgumentDeprecationPath(args.meta),
  } as const;
}

export function fieldArgumentDeprecationReasonAdded(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  arg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentDeprecationReasonAdded> {
  return fieldArgumentDeprecationReasonAddedFromMeta({
    type: ChangeType.FieldArgumentDeprecationReasonAdded,
    meta: {
      typeName: type.name,
      fieldName: field.name,
      argumentName: arg.name,
      addedDeprecationReason: arg.deprecationReason ?? '',
    },
  });
}

export function fieldArgumentDeprecationReasonRemovedFromMeta(
  args: FieldArgumentDeprecationReasonRemovedChange,
) {
  return {
    type: ChangeType.FieldArgumentDeprecationReasonRemoved,
    criticality: {
      level: CriticalityLevel.NonBreaking,
    },
    message: `Deprecation reason was removed from argument '${args.meta.typeName}.${args.meta.fieldName}(${args.meta.argumentName}:)'`,
    meta: args.meta,
    path: fieldArgumentDeprecationPath(args.meta),
  } as const;
}

export function fieldArgumentDeprecationReasonRemoved(
  type: GraphQLObjectType | GraphQLInterfaceType,
  field: GraphQLField<any, any, any>,
  arg: GraphQLArgument,
): Change<typeof ChangeType.FieldArgumentDeprecationReasonRemoved> {
  return fieldArgumentDeprecationReasonRemovedFromMeta({
    type: ChangeType.FieldArgumentDeprecationReasonRemoved,
    meta: {
      typeName: type.name,
      fieldName: field.name,
      argumentName: arg.name,
    },
  });
}
