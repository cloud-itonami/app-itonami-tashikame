import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClaim = defineObject({
  apiName: "Claim",
  displayName: "Claim",
  pluralDisplayName: "Claims",
  description: "A factual assertion ingested from kawaraban news mirror or an ATProto mention, awaiting assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimText: str(),
    sourceChannel: str(),
    ingestedAt: ts(),
    atprotoUri: str(),
    kawarabanId: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceAssessment = defineObject({
  apiName: "SourceAssessment",
  displayName: "Source Assessment",
  pluralDisplayName: "Source Assessments",
  description: "An assessment of primary sources against a claim, producing a confidence score and citation references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    confidenceScore: dbl(),
    citationCount: int(),
    assessmentTimestamp: ts(),
    llmModelId: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorRule = defineObject({
  apiName: "GovernorRule",
  displayName: "Governor Rule",
  pluralDisplayName: "Governor Rules",
  description: "A governance rule enforced by the governor module to gate publication phases and egress permissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleType: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationPhase = defineObject({
  apiName: "PublicationPhase",
  displayName: "Publication Phase",
  pluralDisplayName: "Publication Phases",
  description: "A phase in the publication pipeline governing the transition from draft to published verdict.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    enteredAt: ts(),
    exitedAt: ts(),
    isCurrent: bool(),
    phaseOrder: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerdict = defineObject({
  apiName: "Verdict",
  displayName: "Verdict",
  pluralDisplayName: "Verdicts",
  description: "A citation-grounded fact-check verdict published to app-aozora collection com.etzhayyim.apps.tashikame.factCheck.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictLabel: str(),
    publishedAt: ts(),
    aozoraCollectionUri: str(),
    didRecord: str(),
    crossActorDanjo: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimAssessedBy = defineLink({
  apiName: "claimAssessedBy",
  one: {
    object: objClaim,
    metadata: {
      apiName: "sourceAssessments",
      displayName: "sourceAssessments",
      pluralDisplayName: "sourceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceAssessment,
    metadata: {
      apiName: "assessedClaim",
      displayName: "assessedClaim",
      pluralDisplayName: "assessedClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentGatedBy = defineLink({
  apiName: "assessmentGatedBy",
  one: {
    object: objSourceAssessment,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorRule,
    metadata: {
      apiName: "governedAssessment",
      displayName: "governedAssessment",
      pluralDisplayName: "governedAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictInPhase = defineLink({
  apiName: "verdictInPhase",
  one: {
    object: objVerdict,
    metadata: {
      apiName: "publicationPhases",
      displayName: "publicationPhases",
      pluralDisplayName: "publicationPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationPhase,
    metadata: {
      apiName: "phaseVerdict",
      displayName: "phaseVerdict",
      pluralDisplayName: "phaseVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimYieldsVerdict = defineLink({
  apiName: "claimYieldsVerdict",
  one: {
    object: objClaim,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerdict,
    metadata: {
      apiName: "originatingClaim",
      displayName: "originatingClaim",
      pluralDisplayName: "originatingClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseEnforcedBy = defineLink({
  apiName: "phaseEnforcedBy",
  one: {
    object: objPublicationPhase,
    metadata: {
      apiName: "enforcingRules",
      displayName: "enforcingRules",
      pluralDisplayName: "enforcingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorRule,
    metadata: {
      apiName: "enforcedPhase",
      displayName: "enforcedPhase",
      pluralDisplayName: "enforcedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tashikameFactCheckToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tashikameFactCheckGovernedRecords",
      displayName: "tashikameFactCheckGovernedRecords",
      pluralDisplayName: "tashikameFactCheckGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaim,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tashikameFactCheckToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tashikameFactCheckDomainItems",
      displayName: "tashikameFactCheckDomainItems",
      pluralDisplayName: "tashikameFactCheckDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaim,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestClaim = defineCreateObjectAction({
  objectType: objClaim,
  apiName: "ingest-claim",
  displayName: "Ingest Claim",
  description: "Create a new Claim record from kawaraban or ATProto mention input, setting sourceChannel and ingestedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimText: reqStr(),
    sourceChannel: reqStr(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessClaimSources = defineCreateObjectAction({
  objectType: objSourceAssessment,
  apiName: "assess-claim-sources",
  displayName: "Assess Claim Sources",
  description: "Create a SourceAssessment linked to a Claim, invoking the advisor module to evaluate primary sources and produce a confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confidenceScore: reqDbl(),
    citationCount: reqInt(),
    assessmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorRule = defineCreateObjectAction({
  objectType: objGovernorRule,
  apiName: "enforce-governor-rule",
  displayName: "Enforce Governor Rule",
  description: "Toggle the isActive flag on a GovernorRule to gate or ungate a publication phase transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePublicationPhase = defineCreateObjectAction({
  objectType: objPublicationPhase,
  apiName: "advance-publication-phase",
  displayName: "Advance Publication Phase",
  description: "Exit the current PublicationPhase and enter the next phase in sequence, subject to governor rule enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    exitedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishVerdict = defineCreateObjectAction({
  objectType: objVerdict,
  apiName: "publish-verdict",
  displayName: "Publish Verdict",
  description: "Create a Verdict record and publish it to app-aozora via com.atproto.repo.createRecord, linking to the originating Claim and SourceAssessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictLabel: reqStr(),
    publishedAt: reqTs(),
    aozoraCollectionUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
