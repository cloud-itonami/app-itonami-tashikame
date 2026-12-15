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
    aozoraRecordUri: {
      displayName: 'AozoraRecordUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentId: {
      displayName: 'AssessmentId';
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
    didSubject: {
      displayName: 'DidSubject';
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
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    verdictId: {
      displayName: 'VerdictId';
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
   * Publish a citation-grounded verdict to app-aozora via com.atproto.repo.createRecord.
   */
  export interface Params {
    readonly aozoraRecordUri: ActionParam.PrimitiveType<'string'>;

    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didSubject?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId: ActionParam.PrimitiveType<'string'>;

    readonly verdictLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a citation-grounded verdict to app-aozora via com.atproto.repo.createRecord.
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
 * Publish a citation-grounded verdict to app-aozora via com.atproto.repo.createRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aozoraRecordUri
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [didSubject]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictId
 * @param {ActionParam.PrimitiveType<"string">} verdictLabel
 */
export interface publishVerdict extends ActionDefinition<publishVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishVerdict';
    description: 'Publish a citation-grounded verdict to app-aozora via com.atproto.repo.createRecord.';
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
