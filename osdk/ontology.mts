import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRegulatorySpecBasis = defineObject({
  apiName: "RegulatorySpecBasis",
  displayName: "Regulatory Specification Basis",
  pluralDisplayName: "Regulatory Specification Basises",
  description: "An independently-verified official specification or legal instrument cited as the authoritative basis for a compliance check.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceAuthority: str(),
    legalInstrumentName: str(),
    iso3166Code: str(),
    isLegacyDomain: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Compliance Check",
  pluralDisplayName: "Compliance Checks",
  description: "A single HARD or SOFT regulatory check evaluated by the Market-Entry Compliance Governor against a proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    severity: str(),
    isBlocking: bool(),
    confidenceThreshold: dbl(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryProposal = defineObject({
  apiName: "MarketEntryProposal",
  displayName: "Market-Entry Proposal",
  pluralDisplayName: "Market-Entry Proposals",
  description: "A proposal submitted by an operator seeking compliance guidance for Lithuanian public-procurement registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorBlueprintId: str(),
    registrationTarget: str(),
    vatThresholdAmount: dbl(),
    submittedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The outcome of the Market-Entry Compliance Governor evaluation on a proposal, including all check results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    overallVerdict: str(),
    hardCheckFailures: int(),
    softCheckConfidence: dbl(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated business entity that is the subject of a market-entry compliance engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalForm: str(),
    registrationNumber: str(),
    isVatRegistered: bool(),
    incorporatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A document or attestation submitted as supporting evidence for a compliance check.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    sourceUrl: str(),
    isVerified: bool(),
    uploadedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalEvaluatedByGovernance = defineLink({
  apiName: "proposalEvaluatedByGovernance",
  one: {
    object: objMarketEntryProposal,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "evaluatedProposals",
      displayName: "evaluatedProposals",
      pluralDisplayName: "evaluatedProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckGroundedBySpecBasis = defineLink({
  apiName: "checkGroundedBySpecBasis",
  one: {
    object: objComplianceCheck,
    metadata: {
      apiName: "groundingSpecBases",
      displayName: "groundingSpecBases",
      pluralDisplayName: "groundingSpecBases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatorySpecBasis,
    metadata: {
      apiName: "groundedChecks",
      displayName: "groundedChecks",
      pluralDisplayName: "groundedChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSubjectOfProposal = defineLink({
  apiName: "operatorSubjectOfProposal",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryProposal,
    metadata: {
      apiName: "subjectOperator",
      displayName: "subjectOperator",
      pluralDisplayName: "subjectOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceSupportsCheck = defineLink({
  apiName: "evidenceSupportsCheck",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "supportingChecks",
      displayName: "supportingChecks",
      pluralDisplayName: "supportingChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "supportingEvidence",
      displayName: "supportingEvidence",
      pluralDisplayName: "supportingEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionReferencesProposal = defineLink({
  apiName: "decisionReferencesProposal",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "referencedProposals",
      displayName: "referencedProposals",
      pluralDisplayName: "referencedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryProposal,
    metadata: {
      apiName: "referencingDecisions",
      displayName: "referencingDecisions",
      pluralDisplayName: "referencingDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryProposal = defineCreateObjectAction({
  objectType: objMarketEntryProposal,
  apiName: "submit-market-entry-proposal",
  displayName: "Submit Market-Entry Proposal",
  description: "Creates a new market-entry proposal for an operator entity seeking compliance guidance for Lithuanian public-procurement registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorBlueprintId: reqStr(),
    registrationTarget: reqStr(),
    vatThresholdAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceCheck,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Runs a single HARD or SOFT compliance check against a proposal and records the evaluation result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    severity: reqStr(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Records the final verdict of the Market-Entry Compliance Governor on a proposal, including all check outcomes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    overallVerdict: reqStr(),
    hardCheckFailures: reqInt(),
    softCheckConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUploadEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "upload-evidence-artifact",
  displayName: "Upload Evidence Artifact",
  description: "Attaches a supporting document or attestation to a compliance check for verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    sourceUrl: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Registers a new incorporated business entity as the subject of future market-entry compliance engagements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalForm: reqStr(),
    registrationNumber: reqStr(),
    isVatRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
