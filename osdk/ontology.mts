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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9700 under ADR-2608130100 and ADR-0093.",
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

export const objHouseholdEmployer = defineObject({
  apiName: "HouseholdEmployer",
  displayName: "Household Employer",
  pluralDisplayName: "Household Employers",
  description: "A registered household that employs domestic personnel under ISIC 9700, with jurisdiction-specific safeguarding obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    householdName: str(),
    jurisdictionCode: str(),
    registrationDate: ts(),
    safeguardingTier: str(),
    activeAssignmentCount: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDomesticWorker = defineObject({
  apiName: "DomesticWorker",
  displayName: "Domestic Worker",
  pluralDisplayName: "Domestic Workers",
  description: "An individual employed as domestic personnel (nanny, caregiver, housekeeper, gardener) under ISIC 9700.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    roleCategory: str(),
    certificationLevel: str(),
    registrationDate: ts(),
    hourlyRate: dbl(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssignment = defineObject({
  apiName: "Assignment",
  displayName: "Assignment",
  pluralDisplayName: "Assignments",
  description: "A dispatched domestic employment assignment linking a household employer to a domestic worker for a defined period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assignmentCode: str(),
    status: str(),
    dispatchDate: ts(),
    scheduledHours: dbl(),
    actualHours: dbl(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPayrollEntry = defineObject({
  apiName: "PayrollEntry",
  displayName: "Payroll Entry",
  pluralDisplayName: "Payroll Entrys",
  description: "A payroll posting record for a completed or in-progress domestic employment assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    payPeriodStart: ts(),
    payPeriodEnd: ts(),
    grossAmount: dbl(),
    netAmount: dbl(),
    currencyCode: str(),
    isPosted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafeguardingAssessment = defineObject({
  apiName: "SafeguardingAssessment",
  displayName: "Safeguarding Assessment",
  pluralDisplayName: "Safeguarding Assessments",
  description: "A jurisdiction-specific regulatory assessment evaluating safeguarding compliance for a household employer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    jurisdictionCode: str(),
    complianceScore: dbl(),
    findings: str(),
    isPassed: bool(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionProfile = defineObject({
  apiName: "JurisdictionProfile",
  displayName: "Jurisdiction Profile",
  pluralDisplayName: "Jurisdiction Profiles",
  description: "A regulatory profile defining employment rules, safeguarding requirements, and payroll obligations for a specific jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    minimumWageRate: dbl(),
    maxWeeklyHours: int(),
    requiresBackgroundCheck: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHouseholdHasAssignment = defineLink({
  apiName: "householdHasAssignment",
  one: {
    object: objHouseholdEmployer,
    metadata: {
      apiName: "assignments",
      displayName: "assignments",
      pluralDisplayName: "assignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssignment,
    metadata: {
      apiName: "household",
      displayName: "household",
      pluralDisplayName: "household",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignmentInvolvesWorker = defineLink({
  apiName: "assignmentInvolvesWorker",
  one: {
    object: objAssignment,
    metadata: {
      apiName: "workers",
      displayName: "workers",
      pluralDisplayName: "workers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDomesticWorker,
    metadata: {
      apiName: "assignment",
      displayName: "assignment",
      pluralDisplayName: "assignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignmentGeneratesPayroll = defineLink({
  apiName: "assignmentGeneratesPayroll",
  one: {
    object: objAssignment,
    metadata: {
      apiName: "payrollEntries",
      displayName: "payrollEntries",
      pluralDisplayName: "payrollEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPayrollEntry,
    metadata: {
      apiName: "assignment",
      displayName: "assignment",
      pluralDisplayName: "assignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHouseholdSubjectToAssessment = defineLink({
  apiName: "householdSubjectToAssessment",
  one: {
    object: objHouseholdEmployer,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafeguardingAssessment,
    metadata: {
      apiName: "household",
      displayName: "household",
      pluralDisplayName: "household",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentGovernedByJurisdiction = defineLink({
  apiName: "assessmentGovernedByJurisdiction",
  one: {
    object: objSafeguardingAssessment,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionProfile,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterHouseholdEmployer = defineCreateObjectAction({
  objectType: objHouseholdEmployer,
  apiName: "register-household-employer",
  displayName: "Register Household Employer",
  description: "Creates a new household employer record with jurisdiction validation and initiates safeguarding assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    householdName: reqStr(),
    jurisdictionCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchAssignment = defineCreateObjectAction({
  objectType: objAssignment,
  apiName: "dispatch-assignment",
  displayName: "Dispatch Assignment",
  description: "Dispatches a domestic employment assignment from a household employer to a qualified domestic worker, enforcing jurisdiction compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assignmentCode: reqStr(),
    status: reqStr(),
    dispatchDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPostPayrollEntry = defineCreateObjectAction({
  objectType: objPayrollEntry,
  apiName: "post-payroll-entry",
  displayName: "Post Payroll Entry",
  description: "Calculates and posts a payroll entry for a completed assignment period, applying jurisdiction wage rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payPeriodStart: reqTs(),
    payPeriodEnd: reqTs(),
    grossAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSafeguardingAssessment = defineCreateObjectAction({
  objectType: objSafeguardingAssessment,
  apiName: "conduct-safeguarding-assessment",
  displayName: "Conduct Safeguarding Assessment",
  description: "Runs a jurisdiction-specific safeguarding compliance assessment against a household employer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    jurisdictionCode: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJurisdictionProfile = defineCreateObjectAction({
  objectType: objJurisdictionProfile,
  apiName: "update-jurisdiction-profile",
  displayName: "Update Jurisdiction Profile",
  description: "Updates regulatory parameters for a jurisdiction including minimum wage, hour caps, and background check requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    minimumWageRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
