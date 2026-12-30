import { GraphQLField, GraphQLInterfaceType, GraphQLObjectType, Kind } from 'graphql';
import {
  compareDirectiveLists,
  compareLists,
  isDirectiveListEqual,
  isNotEqual,
  isTypeRefEqual,
  isVoid,
} from '../utils/compare.js';
import { defaultValuesAreEqual } from '../utils/graphql.js';
import { isDeprecated } from '../utils/is-deprecated.js';
import { changesInArgument } from './argument.js';
import {
  directiveUsageAdded,
  directiveUsageChanged,
  directiveUsageRemoved,
} from './changes/directive-usage.js';
import {
  fieldArgumentAdded,
  fieldArgumentRemoved,
  fieldDeprecationAdded,
  fieldDeprecationReasonAdded,
  fieldDeprecationReasonChanged,
  fieldDeprecationReasonRemoved,
  fieldDeprecationRemoved,
  fieldDescriptionAdded,
  fieldDescriptionChanged,
  fieldDescriptionRemoved,
  fieldTypeChanged,
} from './changes/field.js';
import { AddChange } from './schema.js';

const DEPRECATION_REASON_DEFAULT = 'No longer supported';

export function changesInField(
  type: GraphQLObjectType | GraphQLInterfaceType,
  oldField: GraphQLField<any, any> | null,
  newField: GraphQLField<any, any>,
  addChange: AddChange,
) {
  if (oldField !== null && isFieldUnchanged(oldField, newField)) {
    return;
  }

  if (isNotEqual(oldField?.description, newField.description)) {
    if (isVoid(oldField?.description)) {
      addChange(fieldDescriptionAdded(type, newField));
    } else if (isVoid(newField.description)) {
      addChange(fieldDescriptionRemoved(type, oldField!));
    } else {
      addChange(fieldDescriptionChanged(type, oldField!, newField));
    }
  }

  if (isVoid(oldField) || !isDeprecated(oldField)) {
    if (isDeprecated(newField)) {
      addChange(fieldDeprecationAdded(type, newField));
    }
  } else if (!isDeprecated(newField)) {
    if (isDeprecated(oldField)) {
      addChange(fieldDeprecationRemoved(type, oldField));
    }
  } else if (isNotEqual(oldField.deprecationReason, newField.deprecationReason)) {
    if (
      isVoid(oldField.deprecationReason) ||
      oldField.deprecationReason === DEPRECATION_REASON_DEFAULT
    ) {
      addChange(fieldDeprecationReasonAdded(type, newField));
    } else if (
      isVoid(newField.deprecationReason) ||
      newField.deprecationReason === DEPRECATION_REASON_DEFAULT
    ) {
      addChange(fieldDeprecationReasonRemoved(type, oldField));
    } else {
      addChange(fieldDeprecationReasonChanged(type, oldField, newField));
    }
  }

  if (!isVoid(oldField) && !isTypeRefEqual(oldField.type, newField.type)) {
    addChange(fieldTypeChanged(type, oldField!, newField));
  }

  compareLists(oldField?.args ?? [], newField.args, {
    onAdded(arg) {
      addChange(fieldArgumentAdded(type, newField, arg, oldField === null));
    },
    onRemoved(arg) {
      addChange(fieldArgumentRemoved(type, newField, arg));
    },
    onMutual(arg) {
      changesInArgument(type, newField, arg.oldVersion, arg.newVersion, addChange);
    },
  });

  compareDirectiveLists(oldField?.astNode?.directives || [], newField.astNode?.directives || [], {
    onAdded(directive) {
      addChange(
        directiveUsageAdded(
          Kind.FIELD_DEFINITION,
          directive,
          {
            parentType: type,
            field: newField,
          },
          oldField === null,
        ),
      );
      directiveUsageChanged(null, directive, addChange, type, newField);
    },
    onMutual(directive) {
      directiveUsageChanged(directive.oldVersion, directive.newVersion, addChange, type, newField);
    },
    onRemoved(arg) {
      addChange(
        directiveUsageRemoved(Kind.FIELD_DEFINITION, arg, {
          parentType: type,
          field: oldField!,
        }),
      );
    },
  });
}

/**
 * Cheap check for the common case where nothing about a field changed.
 * Covers everything `changesInField` compares (description, deprecation, type, arguments
 * and directive usages). Returning `false` only means the full comparison runs.
 */
function isFieldUnchanged(
  oldField: GraphQLField<any, any>,
  newField: GraphQLField<any, any>,
): boolean {
  if (
    oldField.description !== newField.description ||
    oldField.deprecationReason !== newField.deprecationReason ||
    !isTypeRefEqual(oldField.type, newField.type) ||
    !isDirectiveListEqual(oldField.astNode?.directives, newField.astNode?.directives)
  ) {
    return false;
  }

  const oldArgs = oldField.args;
  const newArgs = newField.args;
  if (oldArgs.length !== newArgs.length) {
    return false;
  }
  for (let i = 0; i < oldArgs.length; i++) {
    const oldArg = oldArgs[i];
    const newArg = newArgs[i];
    if (
      oldArg.name !== newArg.name ||
      oldArg.description !== newArg.description ||
      oldArg.deprecationReason !== newArg.deprecationReason ||
      !isTypeRefEqual(oldArg.type, newArg.type) ||
      !defaultValuesAreEqual(oldArg, newArg) ||
      !isDirectiveListEqual(oldArg.astNode?.directives, newArg.astNode?.directives)
    ) {
      return false;
    }
  }

  return true;
}
