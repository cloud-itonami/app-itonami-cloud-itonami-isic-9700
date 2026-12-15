import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace postPayrollEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    grossAmount: {
      displayName: 'GrossAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isPosted: {
      displayName: 'IsPosted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    netAmount: {
      displayName: 'NetAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    payPeriodEnd: {
      displayName: 'PayPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    payPeriodStart: {
      displayName: 'PayPeriodStart';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Calculates and posts a payroll entry for a completed assignment period, applying jurisdiction wage rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossAmount: ActionParam.PrimitiveType<'double'>;

    readonly isPosted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly netAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly payPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly payPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculates and posts a payroll entry for a completed assignment period, applying jurisdiction wage rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: postPayrollEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<postPayrollEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculates and posts a payroll entry for a completed assignment period, applying jurisdiction wage rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currencyCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossAmount
 * @param {ActionParam.PrimitiveType<"boolean">} [isPosted]
 * @param {ActionParam.PrimitiveType<"double">} [netAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} payPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} payPeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface postPayrollEntry extends ActionDefinition<postPayrollEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'postPayrollEntry';
    description: 'Calculates and posts a payroll entry for a completed assignment period, applying jurisdiction wage rules.';
    displayName: 'Post Payroll Entry';
    modifiedEntities: {
      PayrollEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: postPayrollEntry.ParamsDefinition;
    rid: 'ri.action.post-payroll-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'post-payroll-entry';

    signatures: postPayrollEntry.Signatures;
  };
  apiName: 'postPayrollEntry';
  type: 'action';
  unsanitizedApiName: 'post-payroll-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const postPayrollEntry: postPayrollEntry = {
  apiName: 'postPayrollEntry',
  type: 'action',
  unsanitizedApiName: 'post-payroll-entry',
  osdkMetadata: $osdkMetadata,
};
