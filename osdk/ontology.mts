import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tashikame under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClaim = defineObject({
  apiName: "Claim",
  displayName: "Claim",
  pluralDisplayName: "Claims",
  description: "A factual assertion ingested from kawaraban news mirror or an ATProto mention, awaiting assessment.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    claimText: str(),
    sourceChannel: str(),
    ingestedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceAssessment = defineObject({
  apiName: "SourceAssessment",
  displayName: "Source Assessment",
  pluralDisplayName: "Source Assessments",
  description: "An assessment of a claim against primary sources, produced by the advisor module.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    confidenceScore: dbl(),
    citedSources: str(),
    assessedAt: ts(),
    isVerified: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerdict = defineObject({
  apiName: "Verdict",
  displayName: "Verdict",
  pluralDisplayName: "Verdicts",
  description: "A citation-grounded verdict record published to app-aozora collection com.etzhayyim.apps.tashikame.factCheck.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    verdictLabel: str(),
    publishedAt: ts(),
    aozoraRecordUri: str(),
    didSubject: str(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationPhase = defineObject({
  apiName: "PublicationPhase",
  displayName: "Publication Phase",
  pluralDisplayName: "Publication Phases",
  description: "A phase in the tashikame publication pipeline tracked by the phase module.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    isComplete: bool(),
    retryCount: int(),
    verdictId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorRule = defineObject({
  apiName: "GovernorRule",
  displayName: "Governor Rule",
  pluralDisplayName: "Governor Rules",
  description: "A governance rule enforced by the governor module to gate publication and enforce trust boundaries.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleExpression: str(),
    isEnforced: bool(),
    lastEvaluatedAt: ts(),
    violationCount: int(),
    phaseId: str(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimAssessment = defineLink({
  apiName: "claimAssessment",
  one: {
    object: objClaim,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceAssessment,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkAssessmentVerdict = defineLink({
  apiName: "assessmentVerdict",
  one: {
    object: objSourceAssessment,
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
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkVerdictPhase = defineLink({
  apiName: "verdictPhase",
  one: {
    object: objVerdict,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationPhase,
    metadata: {
      apiName: "verdict",
      displayName: "verdict",
      pluralDisplayName: "verdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verdictId",
});

export const linkPhaseGovernor = defineLink({
  apiName: "phaseGovernor",
  one: {
    object: objPublicationPhase,
    metadata: {
      apiName: "governorRules",
      displayName: "governorRules",
      pluralDisplayName: "governorRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorRule,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkClaimGovernor = defineLink({
  apiName: "claimGovernor",
  one: {
    object: objClaim,
    metadata: {
      apiName: "governorRules",
      displayName: "governorRules",
      pluralDisplayName: "governorRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorRule,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const actionIngestClaim = defineCreateObjectAction({
  objectType: objClaim,
  apiName: "ingest-claim",
  displayName: "Ingest Claim",
  description: "Ingest a new claim from kawaraban or ATProto mention into the assessment queue.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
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
  description: "Run the advisor module to assess a claim against primary sources and produce a confidence-scored assessment.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    confidenceScore: reqDbl(),
    citedSources: reqStr(),
    assessedAt: reqTs(),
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
  description: "Publish a citation-grounded verdict to app-aozora via com.atproto.repo.createRecord.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    verdictLabel: reqStr(),
    publishedAt: reqTs(),
    aozoraRecordUri: reqStr(),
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
  description: "Advance the publication pipeline to the next phase after governor gate approval.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    isComplete: reqBool(),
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
  description: "Evaluate a governor rule against the current pipeline state and record any violations.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleExpression: reqStr(),
    isEnforced: reqBool(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
