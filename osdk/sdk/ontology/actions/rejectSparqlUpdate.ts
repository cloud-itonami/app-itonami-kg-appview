import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectSparqlUpdate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    endpointPath: {
      displayName: 'EndpointPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastRequestAt: {
      displayName: 'LastRequestAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestCount: {
      displayName: 'RequestCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    supportedMethods: {
      displayName: 'SupportedMethods';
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
    updateRejected: {
      displayName: 'UpdateRejected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Enforces the read-only SPARQL policy by rejecting any request containing UPDATE keywords (INSERT, DELETE, LOAD, CLEAR, DROP, GRAPH) with HTTP 403, preserving the ephemeral no-durab
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointPath: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRequestAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly supportedMethods: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updateRejected: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enforces the read-only SPARQL policy by rejecting any request containing UPDATE keywords (INSERT, DELETE, LOAD, CLEAR, DROP, GRAPH) with HTTP 403, preserving the ephemeral no-durab
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectSparqlUpdate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectSparqlUpdate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enforces the read-only SPARQL policy by rejecting any request containing UPDATE keywords (INSERT, DELETE, LOAD, CLEAR, DROP, GRAPH) with HTTP 403, preserving the ephemeral no-durab
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointPath
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRequestAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [requestCount]
 * @param {ActionParam.PrimitiveType<"string">} supportedMethods
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} updateRejected
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectSparqlUpdate extends ActionDefinition<rejectSparqlUpdate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectSparqlUpdate';
    description: 'Enforces the read-only SPARQL policy by rejecting any request containing UPDATE keywords (INSERT, DELETE, LOAD, CLEAR, DROP, GRAPH) with HTTP 403, preserving the ephemeral no-durab';
    displayName: 'Reject SPARQL Update';
    modifiedEntities: {
      SparqlEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectSparqlUpdate.ParamsDefinition;
    rid: 'ri.action.reject-sparql-update';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-sparql-update';

    signatures: rejectSparqlUpdate.Signatures;
  };
  apiName: 'rejectSparqlUpdate';
  type: 'action';
  unsanitizedApiName: 'reject-sparql-update';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectSparqlUpdate: rejectSparqlUpdate = {
  apiName: 'rejectSparqlUpdate',
  type: 'action',
  unsanitizedApiName: 'reject-sparql-update',
  osdkMetadata: $osdkMetadata,
};
