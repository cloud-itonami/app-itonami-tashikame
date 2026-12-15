export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tashikame" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tashikame-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tashikamefactcheck" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTashikame" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tashikame Fact-Check Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the tashikame fact-check verdict pipeline: claim ingestion, source assessment, and citation-grounded verdict publication to app-aozora." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tashikame-fact-check-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Claim": "claimId",
  "SourceAssessment": "assessmentId",
  "Verdict": "verdictId",
  "PublicationPhase": "phaseId",
  "GovernorRule": "ruleId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-claim": {
    "objectType": "Claim",
    "primaryKey": "claimId"
  },
  "assess-claim-sources": {
    "objectType": "SourceAssessment",
    "primaryKey": "assessmentId"
  },
  "publish-verdict": {
    "objectType": "Verdict",
    "primaryKey": "verdictId"
  },
  "advance-publication-phase": {
    "objectType": "PublicationPhase",
    "primaryKey": "phaseId"
  },
  "enforce-governor-rule": {
    "objectType": "GovernorRule",
    "primaryKey": "ruleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
