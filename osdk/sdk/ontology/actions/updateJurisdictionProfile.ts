import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateJurisdictionProfile {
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionName: {
      displayName: 'JurisdictionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxWeeklyHours: {
      displayName: 'MaxWeeklyHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    minimumWageRate: {
      displayName: 'MinimumWageRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requiresBackgroundCheck: {
      displayName: 'RequiresBackgroundCheck';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Updates regulatory parameters for a jurisdiction including minimum wage, hour caps, and background check requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionName: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxWeeklyHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly minimumWageRate: ActionParam.PrimitiveType<'double'>;

    readonly requiresBackgroundCheck?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates regulatory parameters for a jurisdiction including minimum wage, hour caps, and background check requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateJurisdictionProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateJurisdictionProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates regulatory parameters for a jurisdiction including minimum wage, hour caps, and background check requirements.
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
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} [maxWeeklyHours]
 * @param {ActionParam.PrimitiveType<"double">} minimumWageRate
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresBackgroundCheck]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateJurisdictionProfile extends ActionDefinition<updateJurisdictionProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateJurisdictionProfile';
    description: 'Updates regulatory parameters for a jurisdiction including minimum wage, hour caps, and background check requirements.';
    displayName: 'Update Jurisdiction Profile';
    modifiedEntities: {
      JurisdictionProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateJurisdictionProfile.ParamsDefinition;
    rid: 'ri.action.update-jurisdiction-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-jurisdiction-profile';

    signatures: updateJurisdictionProfile.Signatures;
  };
  apiName: 'updateJurisdictionProfile';
  type: 'action';
  unsanitizedApiName: 'update-jurisdiction-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateJurisdictionProfile: updateJurisdictionProfile = {
  apiName: 'updateJurisdictionProfile',
  type: 'action',
  unsanitizedApiName: 'update-jurisdiction-profile',
  osdkMetadata: $osdkMetadata,
};
