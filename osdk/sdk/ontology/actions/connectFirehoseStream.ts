import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace connectFirehoseStream {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backoffAttempt: {
      displayName: 'BackoffAttempt';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    commitCount: {
      displayName: 'CommitCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    connectionState: {
      displayName: 'ConnectionState';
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCommitAt: {
      displayName: 'LastCommitAt';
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
    streamUrl: {
      displayName: 'StreamUrl';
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
   * Initiates a Jetstream WebSocket connection to the specified wss:// endpoint, enabling live com.etzhayyim.kg.* commit ingestion into the OxiGraph MemoryStore with exponential backof
   */
  export interface Params {
    readonly backoffAttempt?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly commitCount: ActionParam.PrimitiveType<'integer'>;

    readonly connectionState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCommitAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly streamUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a Jetstream WebSocket connection to the specified wss:// endpoint, enabling live com.etzhayyim.kg.* commit ingestion into the OxiGraph MemoryStore with exponential backof
     */
    applyAction<OP extends ApplyActionOptions>(
      args: connectFirehoseStream.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<connectFirehoseStream.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a Jetstream WebSocket connection to the specified wss:// endpoint, enabling live com.etzhayyim.kg.* commit ingestion into the OxiGraph MemoryStore with exponential backof
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [backoffAttempt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} commitCount
 * @param {ActionParam.PrimitiveType<"string">} connectionState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCommitAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} streamUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface connectFirehoseStream extends ActionDefinition<connectFirehoseStream.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'connectFirehoseStream';
    description: 'Initiates a Jetstream WebSocket connection to the specified wss:// endpoint, enabling live com.etzhayyim.kg.* commit ingestion into the OxiGraph MemoryStore with exponential backof';
    displayName: 'Connect Firehose Stream';
    modifiedEntities: {
      FirehoseStream: {
        created: true;
        modified: false;
      };
    };
    parameters: connectFirehoseStream.ParamsDefinition;
    rid: 'ri.action.connect-firehose-stream';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'connect-firehose-stream';

    signatures: connectFirehoseStream.Signatures;
  };
  apiName: 'connectFirehoseStream';
  type: 'action';
  unsanitizedApiName: 'connect-firehose-stream';
  osdkMetadata: typeof $osdkMetadata;
}

export const connectFirehoseStream: connectFirehoseStream = {
  apiName: 'connectFirehoseStream',
  type: 'action',
  unsanitizedApiName: 'connect-firehose-stream',
  osdkMetadata: $osdkMetadata,
};
