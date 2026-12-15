import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMarketEntryProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    operatorBlueprintId: {
      displayName: 'OperatorBlueprintId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTarget: {
      displayName: 'RegistrationTarget';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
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
    vatThresholdAmount: {
      displayName: 'VatThresholdAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Creates a new market-entry proposal for an operator entity seeking compliance guidance for Lithuanian public-procurement registration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorBlueprintId: ActionParam.PrimitiveType<'string'>;

    readonly registrationTarget: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vatThresholdAmount: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new market-entry proposal for an operator entity seeking compliance guidance for Lithuanian public-procurement registration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMarketEntryProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMarketEntryProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new market-entry proposal for an operator entity seeking compliance guidance for Lithuanian public-procurement registration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorBlueprintId
 * @param {ActionParam.PrimitiveType<"string">} registrationTarget
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} vatThresholdAmount
 */
export interface submitMarketEntryProposal extends ActionDefinition<submitMarketEntryProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMarketEntryProposal';
    description: 'Creates a new market-entry proposal for an operator entity seeking compliance guidance for Lithuanian public-procurement registration.';
    displayName: 'Submit Market-Entry Proposal';
    modifiedEntities: {
      MarketEntryProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMarketEntryProposal.ParamsDefinition;
    rid: 'ri.action.submit-market-entry-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-market-entry-proposal';

    signatures: submitMarketEntryProposal.Signatures;
  };
  apiName: 'submitMarketEntryProposal';
  type: 'action';
  unsanitizedApiName: 'submit-market-entry-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMarketEntryProposal: submitMarketEntryProposal = {
  apiName: 'submitMarketEntryProposal',
  type: 'action',
  unsanitizedApiName: 'submit-market-entry-proposal',
  osdkMetadata: $osdkMetadata,
};
