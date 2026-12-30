import {
  ASTNode,
  ConstArgumentNode,
  ConstDirectiveNode,
  DEFAULT_DEPRECATION_REASON,
  GraphQLDeprecatedDirective,
  InputValueDefinitionNode,
  Kind,
} from 'graphql';
import { Change, ChangeType } from '@graphql-inspector/core';
import {
  AddedAttributeAlreadyExistsError,
  AddedAttributeCoordinateNotFoundError,
  AddedCoordinateAlreadyExistsError,
  ChangedAncestorCoordinateNotFoundError,
  ChangedCoordinateKindMismatchError,
  ChangedCoordinateNotFoundError,
  ChangePathMissingError,
  DeletedAncestorCoordinateNotFoundError,
  DeletedAttributeNotFoundError,
  ValueMismatchError,
} from '../errors.js';
import { nameNode, stringNode } from '../node-templates.js';
import type { PatchConfig, PatchContext } from '../types.js';
import { findNamedNode, parentPath } from '../utils.js';

/**
 * Field arguments and input fields are both input values, so one set of patches covers both.
 *
 * A diff of two SDL schemas describes each of these edits twice: once as a deprecation change
 * and once as the `DIRECTIVE_USAGE_*` changes for `@deprecated`, which follow it. A diff that was
 * run through `simplifyChanges`, or that compared a schema without an AST, has only the
 * deprecation change. Every patch here therefore leaves the schema in the state the change
 * describes and reports a no-op if it is already there, so that either form, or both, can be
 * applied.
 */
type DeprecationAdded =
  | typeof ChangeType.FieldArgumentDeprecationAdded
  | typeof ChangeType.InputFieldDeprecationAdded;
type DeprecationRemoved =
  | typeof ChangeType.FieldArgumentDeprecationRemoved
  | typeof ChangeType.InputFieldDeprecationRemoved;
type DeprecationReasonAdded =
  | typeof ChangeType.FieldArgumentDeprecationReasonAdded
  | typeof ChangeType.InputFieldDeprecationReasonAdded;
type DeprecationReasonChanged =
  | typeof ChangeType.FieldArgumentDeprecationReasonChanged
  | typeof ChangeType.InputFieldDeprecationReasonChanged;
type DeprecationReasonRemoved =
  | typeof ChangeType.FieldArgumentDeprecationReasonRemoved
  | typeof ChangeType.InputFieldDeprecationReasonRemoved;

const DEPRECATED = GraphQLDeprecatedDirective.name;
const REASON = 'reason';

/**
 * Finds the argument or input field that a deprecation change applies to. The change's path is
 * that input value's coordinate followed by "@deprecated".
 */
function findInputValue(
  change: Change<any>,
  nodeByPath: Map<string, ASTNode>,
  config: PatchConfig,
  notFoundError: (path: string) => Error,
): { node: InputValueDefinitionNode; path: string } | undefined {
  if (!change.path) {
    config.onError(new ChangePathMissingError(change), change);
    return;
  }
  const node = nodeByPath.get(parentPath(change.path));
  if (!node) {
    config.onError(notFoundError(change.path), change);
    return;
  }
  if (node.kind !== Kind.INPUT_VALUE_DEFINITION) {
    config.onError(
      new ChangedCoordinateKindMismatchError(Kind.INPUT_VALUE_DEFINITION, node.kind),
      change,
    );
    return;
  }
  return { node, path: change.path };
}

function findDeprecatedDirective(node: InputValueDefinitionNode): ConstDirectiveNode | undefined {
  // @note this nullish check is critical even though the types dont recognize it. A removed
  // directive leaves a hole in the list until patching finishes.
  return node.directives?.find(directive => directive?.name.value === DEPRECATED);
}

/** The reason as written on the directive. A bare `@deprecated` has none. */
function getReason(directive: ConstDirectiveNode): string | undefined {
  const value = findNamedNode(directive.arguments, REASON)?.value;
  return value?.kind === Kind.STRING ? value.value : undefined;
}

function withoutReason(directive: ConstDirectiveNode): ConstArgumentNode[] {
  return (directive.arguments ?? []).filter(argument => argument.name.value !== REASON);
}

function setReason(directive: ConstDirectiveNode, reason: string): void {
  (directive.arguments as ConstArgumentNode[] | undefined) = [
    ...withoutReason(directive),
    { kind: Kind.ARGUMENT, name: nameNode(REASON), value: stringNode(reason) },
  ];
}

/** graphql-js reports the default reason for a bare `@deprecated`, so it is not written out. */
function isWrittenReason(reason: string | undefined): reason is string {
  return !!reason && reason !== DEFAULT_DEPRECATION_REASON;
}

export function inputValueDeprecationAdded(
  change: Change<DeprecationAdded>,
  nodeByPath: Map<string, ASTNode>,
  config: PatchConfig,
  _context: PatchContext,
) {
  const inputValue = findInputValue(
    change,
    nodeByPath,
    config,
    path =>
      new ChangedAncestorCoordinateNotFoundError(path, change.type, change.meta.deprecationReason),
  );
  if (!inputValue) {
    return;
  }
  const { node, path } = inputValue;

  if (findDeprecatedDirective(node)) {
    config.onError(new AddedCoordinateAlreadyExistsError(path, change.type), change);
    return;
  }

  const directive: ConstDirectiveNode = { kind: Kind.DIRECTIVE, name: nameNode(DEPRECATED) };
  if (isWrittenReason(change.meta.deprecationReason)) {
    setReason(directive, change.meta.deprecationReason);
  }
  (node.directives as ConstDirectiveNode[] | undefined) = [...(node.directives ?? []), directive];
}

export function inputValueDeprecationRemoved(
  change: Change<DeprecationRemoved>,
  nodeByPath: Map<string, ASTNode>,
  config: PatchConfig,
  _context: PatchContext,
) {
  const inputValue = findInputValue(
    change,
    nodeByPath,
    config,
    path => new DeletedAncestorCoordinateNotFoundError(path, change.type, `@${DEPRECATED}`),
  );
  if (!inputValue) {
    return;
  }
  const { node, path } = inputValue;

  const directive = findDeprecatedDirective(node);
  if (!directive) {
    config.onError(
      new DeletedAttributeNotFoundError(path, change.type, 'directives', DEPRECATED),
      change,
    );
    return;
  }

  (node.directives as ConstDirectiveNode[] | undefined) = node.directives?.filter(
    existing => existing !== directive,
  );
}

export function inputValueDeprecationReasonAdded(
  change: Change<DeprecationReasonAdded>,
  nodeByPath: Map<string, ASTNode>,
  config: PatchConfig,
  _context: PatchContext,
) {
  const addedReason = change.meta.addedDeprecationReason;
  const inputValue = findInputValue(
    change,
    nodeByPath,
    config,
    path => new ChangedAncestorCoordinateNotFoundError(path, change.type, addedReason),
  );
  if (!inputValue) {
    return;
  }
  const { node, path } = inputValue;

  const directive = findDeprecatedDirective(node);
  if (!directive) {
    config.onError(
      new AddedAttributeCoordinateNotFoundError(path, change.type, addedReason),
      change,
    );
    return;
  }

  const reason = getReason(directive);
  if (reason === addedReason) {
    config.onError(
      new AddedAttributeAlreadyExistsError(path, change.type, 'arguments', addedReason),
      change,
    );
    return;
  }
  if (isWrittenReason(reason)) {
    config.onError(new ValueMismatchError(Kind.STRING, undefined, reason), change);
  }
  setReason(directive, addedReason);
}

export function inputValueDeprecationReasonChanged(
  change: Change<DeprecationReasonChanged>,
  nodeByPath: Map<string, ASTNode>,
  config: PatchConfig,
  _context: PatchContext,
) {
  const inputValue = findInputValue(
    change,
    nodeByPath,
    config,
    path =>
      new ChangedAncestorCoordinateNotFoundError(
        path,
        change.type,
        change.meta.newDeprecationReason,
      ),
  );
  if (!inputValue) {
    return;
  }

  const directive = findDeprecatedDirective(inputValue.node);
  if (!directive) {
    config.onError(new ChangedCoordinateNotFoundError(Kind.DIRECTIVE, DEPRECATED), change);
    return;
  }

  const reason = getReason(directive);
  if (reason !== change.meta.oldDeprecationReason) {
    config.onError(
      new ValueMismatchError(Kind.STRING, change.meta.oldDeprecationReason, reason),
      change,
    );
  }
  setReason(directive, change.meta.newDeprecationReason);
}

export function inputValueDeprecationReasonRemoved(
  change: Change<DeprecationReasonRemoved>,
  nodeByPath: Map<string, ASTNode>,
  config: PatchConfig,
  _context: PatchContext,
) {
  const inputValue = findInputValue(
    change,
    nodeByPath,
    config,
    path => new DeletedAncestorCoordinateNotFoundError(path, change.type, REASON),
  );
  if (!inputValue) {
    return;
  }
  const { node, path } = inputValue;

  const directive = findDeprecatedDirective(node);
  if (!directive || getReason(directive) === undefined) {
    config.onError(
      new DeletedAttributeNotFoundError(path, change.type, 'arguments', REASON),
      change,
    );
    return;
  }

  (directive.arguments as ConstArgumentNode[] | undefined) = withoutReason(directive);
}
