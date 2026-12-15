import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceGovernorRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ruleExpression: {
      displayName: 'RuleExpression';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Evaluate a governor rule against the current pipeline state and record any violations.
   */
  export interface Params {
    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ruleExpression: ActionParam.PrimitiveType<'string'>;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate a governor rule against the current pipeline state and record any violations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceGovernorRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceGovernorRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate a governor rule against the current pipeline state and record any violations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnforced
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} ruleExpression
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface enforceGovernorRule extends ActionDefinition<enforceGovernorRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceGovernorRule';
    description: 'Evaluate a governor rule against the current pipeline state and record any violations.';
    displayName: 'Enforce Governor Rule';
    modifiedEntities: {
      GovernorRule: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceGovernorRule.ParamsDefinition;
    rid: 'ri.action.enforce-governor-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-governor-rule';

    signatures: enforceGovernorRule.Signatures;
  };
  apiName: 'enforceGovernorRule';
  type: 'action';
  unsanitizedApiName: 'enforce-governor-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceGovernorRule: enforceGovernorRule = {
  apiName: 'enforceGovernorRule',
  type: 'action',
  unsanitizedApiName: 'enforce-governor-rule',
  osdkMetadata: $osdkMetadata,
};
