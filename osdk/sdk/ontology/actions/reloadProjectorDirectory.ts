import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reloadProjectorDirectory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrStage: {
      displayName: 'AdrStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loadedAt: {
      displayName: 'LoadedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceKind: {
      displayName: 'SourceKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUri: {
      displayName: 'SourceUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Re-loads all kg.node and kg.edge JSON files from a kg-projector out/ directory into the OxiGraph MemoryStore (K2.a cold-start path).
   */
  export interface Params {
    readonly adrStage: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loadedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceKind: ActionParam.PrimitiveType<'string'>;

    readonly sourceUri: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-loads all kg.node and kg.edge JSON files from a kg-projector out/ directory into the OxiGraph MemoryStore (K2.a cold-start path).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reloadProjectorDirectory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reloadProjectorDirectory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-loads all kg.node and kg.edge JSON files from a kg-projector out/ directory into the OxiGraph MemoryStore (K2.a cold-start path).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrStage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loadedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceKind
 * @param {ActionParam.PrimitiveType<"string">} sourceUri
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reloadProjectorDirectory extends ActionDefinition<reloadProjectorDirectory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reloadProjectorDirectory';
    description: 'Re-loads all kg.node and kg.edge JSON files from a kg-projector out/ directory into the OxiGraph MemoryStore (K2.a cold-start path).';
    displayName: 'Reload Projector Directory';
    modifiedEntities: {
      ColdStartSource: {
        created: true;
        modified: false;
      };
    };
    parameters: reloadProjectorDirectory.ParamsDefinition;
    rid: 'ri.action.reload-projector-directory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reload-projector-directory';

    signatures: reloadProjectorDirectory.Signatures;
  };
  apiName: 'reloadProjectorDirectory';
  type: 'action';
  unsanitizedApiName: 'reload-projector-directory';
  osdkMetadata: typeof $osdkMetadata;
}

export const reloadProjectorDirectory: reloadProjectorDirectory = {
  apiName: 'reloadProjectorDirectory',
  type: 'action',
  unsanitizedApiName: 'reload-projector-directory',
  osdkMetadata: $osdkMetadata,
};
