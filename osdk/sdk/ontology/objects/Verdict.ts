import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceAssessment } from './SourceAssessment.js';
import type { PublicationPhase } from './PublicationPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Verdict {
  export type PropertyKeys =
    | 'aozoraRecordUri'
    | 'assessmentId'
    | 'createdAt'
    | 'didSubject'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'publishedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdictId'
    | 'verdictLabel';

  export interface Links {
    readonly assessment: $SingleLinkAccessor<SourceAssessment>;
    readonly phases: PublicationPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AozoraRecordUri'
     */
    readonly aozoraRecordUri: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidSubject'
     */
    readonly didSubject: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerdictId'
     */
    readonly verdictId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VerdictLabel'
     */
    readonly verdictLabel: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Verdict, Verdict.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Verdict.Props = keyof Verdict.Props,
  > = $Osdk.Instance<Verdict, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Verdict.Props = keyof Verdict.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Verdict extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Verdict';
  primaryKeyApiName: 'verdictId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Verdict.ObjectSet;
    props: Verdict.Props;
    linksType: Verdict.Links;
    strictProps: Verdict.StrictProps;
    requiredProps: 'verdictId';
    apiName: 'Verdict';
    description: 'A citation-grounded verdict record published to app-aozora collection com.etzhayyim.apps.tashikame.factCheck.';
    displayName: 'Verdict';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assessment: $ObjectMetadata.Link<SourceAssessment, false>;
      phases: $ObjectMetadata.Link<PublicationPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verdictId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AozoraRecordUri'
       */
      aozoraRecordUri: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidSubject'
       */
      didSubject: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerdictId'
       */
      verdictId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerdictLabel'
       */
      verdictLabel: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Verdict';
    status: 'ACTIVE';
    titleProperty: 'verdictId';
    type: 'object';
    visibility: undefined;
  };
}

export const Verdict = {
  type: 'object',
  apiName: 'Verdict',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verdictId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Verdict',
  },
} satisfies Verdict & { internalDoNotUseMetadata: { rid: string } } as Verdict;
