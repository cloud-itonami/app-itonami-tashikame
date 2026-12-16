<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tashikame — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tashikame-v1`
- **Display Name**: Tashikame Fact-Check Verdict Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tashikameFactCheckToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tashikameFactCheckToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `Claim` (PK: `entityId`) — A factual assertion ingested from kawaraban news mirror or an ATProto mention, awaiting assessment.
- `SourceAssessment` (PK: `entityId`) — An assessment of primary sources against a claim, producing a confidence score and citation references.
- `GovernorRule` (PK: `entityId`) — A governance rule enforced by the governor module to gate publication phases and egress permissions.
- `PublicationPhase` (PK: `entityId`) — A phase in the publication pipeline governing the transition from draft to published verdict.
- `Verdict` (PK: `entityId`) — A citation-grounded fact-check verdict published to app-aozora collection com.etzhayyim.apps.tashikame.factCheck.
