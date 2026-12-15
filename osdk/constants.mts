export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ltu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ltumarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ltu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lithuania Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the regulatory artifacts, compliance checks, and governance workflows required for an independent operator to navigate Lithuanian public-procurement registration and EU single-market rules." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ltu-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatorySpecBasis": "entityId",
  "ComplianceCheck": "entityId",
  "MarketEntryProposal": "entityId",
  "GovernanceDecision": "entityId",
  "OperatorEntity": "entityId",
  "EvidenceArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-proposal": {
    "objectType": "MarketEntryProposal",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceCheck",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "upload-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  },
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
