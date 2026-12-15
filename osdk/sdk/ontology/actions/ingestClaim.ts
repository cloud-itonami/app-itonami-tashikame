import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimText: {
      displayName: 'ClaimText';
      multiplicity: false;
      nullable: false;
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceChannel: {
      displayName: 'SourceChannel';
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
  };

  /**
   * Ingest a new claim from kawaraban or ATProto mention into the assessment queue.
   */
  export interface Params {
    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly claimText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceChannel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new claim from kawaraban or ATProto mention into the assessment queue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new claim from kawaraban or ATProto mention into the assessment queue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"string">} claimText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} sourceChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestClaim extends ActionDefinition<ingestClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestClaim';
    description: 'Ingest a new claim from kawaraban or ATProto mention into the assessment queue.';
    displayName: 'Ingest Claim';
    modifiedEntities: {
      Claim: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestClaim.ParamsDefinition;
    rid: 'ri.action.ingest-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-claim';

    signatures: ingestClaim.Signatures;
  };
  apiName: 'ingestClaim';
  type: 'action';
  unsanitizedApiName: 'ingest-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestClaim: ingestClaim = {
  apiName: 'ingestClaim',
  type: 'action',
  unsanitizedApiName: 'ingest-claim',
  osdkMetadata: $osdkMetadata,
};
