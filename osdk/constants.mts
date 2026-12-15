export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9700" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-970-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.domesticemploymentops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9700" as const;
export const ONTOLOGY_DISPLAY_NAME = "Domestic Employment Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9700 community domestic employment: household-employer registration, assignment dispatch, safeguarding assessment, and payroll posting across jurisdictions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/domestic-employment-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HouseholdEmployer": "entityId",
  "DomesticWorker": "entityId",
  "Assignment": "entityId",
  "PayrollEntry": "entityId",
  "SafeguardingAssessment": "entityId",
  "JurisdictionProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-household-employer": {
    "objectType": "HouseholdEmployer",
    "primaryKey": "entityId"
  },
  "dispatch-assignment": {
    "objectType": "Assignment",
    "primaryKey": "entityId"
  },
  "post-payroll-entry": {
    "objectType": "PayrollEntry",
    "primaryKey": "entityId"
  },
  "conduct-safeguarding-assessment": {
    "objectType": "SafeguardingAssessment",
    "primaryKey": "entityId"
  },
  "update-jurisdiction-profile": {
    "objectType": "JurisdictionProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
