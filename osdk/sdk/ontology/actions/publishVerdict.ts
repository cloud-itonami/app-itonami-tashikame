import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aozoraCollectionUri: {
      displayName: 'AozoraCollectionUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    crossActorDanjo: {
      displayName: 'CrossActorDanjo';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    didRecord: {
      displayName: 'DidRecord';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    verdictLabel: {
      displayName: 'VerdictLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a Verdict record and publish it to app-aozora via com.atproto.repo.createRecord, linking to the originating Claim and SourceAssessment.
   */
  export interface Params {
    readonly aozoraCollectionUri: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossActorDanjo?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly didRecord?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a Verdict record and publish it to app-aozora via com.atproto.repo.createRecord, linking to the originating Claim and SourceAssessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a Verdict record and publish it to app-aozora via com.atproto.repo.createRecord, linking to the originating Claim and SourceAssessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aozoraCollectionUri
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [crossActorDanjo]
 * @param {ActionParam.PrimitiveType<"string">} [didRecord]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictLabel
 */
export interface publishVerdict extends ActionDefinition<publishVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishVerdict';
    description: 'Create a Verdict record and publish it to app-aozora via com.atproto.repo.createRecord, linking to the originating Claim and SourceAssessment.';
    displayName: 'Publish Verdict';
    modifiedEntities: {
      Verdict: {
        created: true;
        modified: false;
      };
    };
    parameters: publishVerdict.ParamsDefinition;
    rid: 'ri.action.publish-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-verdict';

    signatures: publishVerdict.Signatures;
  };
  apiName: 'publishVerdict';
  type: 'action';
  unsanitizedApiName: 'publish-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishVerdict: publishVerdict = {
  apiName: 'publishVerdict',
  type: 'action',
  unsanitizedApiName: 'publish-verdict',
  osdkMetadata: $osdkMetadata,
};
