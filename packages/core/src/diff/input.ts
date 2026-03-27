import { GraphQLInputField, GraphQLInputObjectType, Kind } from 'graphql';
import {
  compareDirectiveLists,
  compareLists,
  isNotEqual,
  isTypeRefEqual,
  isVoid,
} from '../utils/compare.js';
import { defaultValuesAreEqual } from '../utils/graphql.js';
import { isDeprecated } from '../utils/is-deprecated.js';
import {
  directiveUsageAdded,
  directiveUsageChanged,
  directiveUsageRemoved,
} from './changes/directive-usage.js';
import {
  inputFieldAdded,
  inputFieldDefaultValueChanged,
  inputFieldDeprecationAdded,
  inputFieldDeprecationReasonAdded,
  inputFieldDeprecationReasonChanged,
  inputFieldDeprecationReasonRemoved,
  inputFieldDeprecationRemoved,
  inputFieldDescriptionAdded,
  inputFieldDescriptionChanged,
  inputFieldDescriptionRemoved,
  inputFieldRemoved,
  inputFieldTypeChanged,
} from './changes/input.js';
import { AddChange } from './schema.js';

const DEPRECATION_REASON_DEFAULT = 'No longer supported';

export function changesInInputObject(
  oldInput: GraphQLInputObjectType | null,
  newInput: GraphQLInputObjectType,
  addChange: AddChange,
) {
  const oldFields = oldInput?.getFields() ?? {};
  const newFields = newInput.getFields();

  compareLists(Object.values(oldFields), Object.values(newFields), {
    onAdded(field) {
      addChange(inputFieldAdded(newInput, field, oldInput == null));
      changesInInputField(newInput, null, field, addChange);
    },
    onRemoved(field) {
      addChange(inputFieldRemoved(oldInput!, field));
    },
    onMutual(field) {
      changesInInputField(newInput, field.oldVersion, field.newVersion, addChange);
    },
  });

  compareDirectiveLists(oldInput?.astNode?.directives || [], newInput.astNode?.directives || [], {
    onAdded(directive) {
      addChange(
        directiveUsageAdded(
          Kind.INPUT_OBJECT_TYPE_DEFINITION,
          directive,
          newInput,
          oldInput === null,
        ),
      );
      directiveUsageChanged(null, directive, addChange, newInput);
    },
    onMutual(directive) {
      directiveUsageChanged(directive.oldVersion, directive.newVersion, addChange, newInput);
    },
    onRemoved(directive) {
      addChange(directiveUsageRemoved(Kind.INPUT_OBJECT_TYPE_DEFINITION, directive, oldInput!));
    },
  });
}

function changesInInputField(
  input: GraphQLInputObjectType,
  oldField: GraphQLInputField | null,
  newField: GraphQLInputField,
  addChange: AddChange,
) {
  if (isNotEqual(oldField?.description, newField.description)) {
    if (isVoid(oldField?.description)) {
      addChange(inputFieldDescriptionAdded(input, newField));
    } else if (isVoid(newField.description)) {
      addChange(inputFieldDescriptionRemoved(input, oldField!));
    } else {
      addChange(inputFieldDescriptionChanged(input, oldField!, newField));
    }
  }

  if (isVoid(oldField) || !isDeprecated(oldField)) {
    if (isDeprecated(newField)) {
      addChange(inputFieldDeprecationAdded(input, newField));
    }
  } else if (!isDeprecated(newField)) {
    if (isDeprecated(oldField)) {
      addChange(inputFieldDeprecationRemoved(input, oldField));
    }
  } else if (isNotEqual(oldField.deprecationReason, newField.deprecationReason)) {
    if (
      isVoid(oldField.deprecationReason) ||
      oldField.deprecationReason === DEPRECATION_REASON_DEFAULT
    ) {
      addChange(inputFieldDeprecationReasonAdded(input, newField));
    } else if (
      isVoid(newField.deprecationReason) ||
      newField.deprecationReason === DEPRECATION_REASON_DEFAULT
    ) {
      addChange(inputFieldDeprecationReasonRemoved(input, oldField));
    } else {
      addChange(inputFieldDeprecationReasonChanged(input, oldField, newField));
    }
  }

  if (!isVoid(oldField)) {
    if (!defaultValuesAreEqual(oldField, newField)) {
      addChange(inputFieldDefaultValueChanged(input, oldField, newField));
    }

    if (!isVoid(oldField) && !isTypeRefEqual(oldField.type, newField.type)) {
      addChange(inputFieldTypeChanged(input, oldField, newField));
    }
  }

  if (oldField?.astNode?.directives || newField.astNode?.directives) {
    compareDirectiveLists(oldField?.astNode?.directives || [], newField.astNode?.directives || [], {
      onAdded(directive) {
        addChange(
          directiveUsageAdded(
            Kind.INPUT_VALUE_DEFINITION,
            directive,
            {
              type: input,
              field: newField,
            },
            oldField === null,
          ),
        );
        directiveUsageChanged(null, directive, addChange, input, newField);
      },
      onMutual(directive) {
        directiveUsageChanged(
          directive.oldVersion,
          directive.newVersion,
          addChange,
          input,
          newField,
        );
      },
      onRemoved(directive) {
        addChange(
          directiveUsageRemoved(Kind.INPUT_VALUE_DEFINITION, directive, {
            type: input,
            field: newField,
          }),
        );
      },
    });
  }
}
