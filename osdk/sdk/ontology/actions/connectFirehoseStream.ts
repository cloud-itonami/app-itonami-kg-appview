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
    commitCount: {
      displayName: 'CommitCount';
      multiplicity: false;
      nullable: true;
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
    lastCommitAt: {
      displayName: 'LastCommitAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reconnectAttempt: {
      displayName: 'ReconnectAttempt';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Opens a Jetstream WebSocket connection to the configured wss:// URL and begins ingesting com.etzhayyim.kg.* commits with exponential-backoff reconnect.
   */
  export interface Params {
    readonly commitCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly connectionState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCommitAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reconnectAttempt: ActionParam.PrimitiveType<'integer'>;

    readonly streamUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a Jetstream WebSocket connection to the configured wss:// URL and begins ingesting com.etzhayyim.kg.* commits with exponential-backoff reconnect.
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
 * Opens a Jetstream WebSocket connection to the configured wss:// URL and begins ingesting com.etzhayyim.kg.* commits with exponential-backoff reconnect.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [commitCount]
 * @param {ActionParam.PrimitiveType<"string">} connectionState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCommitAt]
 * @param {ActionParam.PrimitiveType<"integer">} reconnectAttempt
 * @param {ActionParam.PrimitiveType<"string">} streamUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface connectFirehoseStream extends ActionDefinition<connectFirehoseStream.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'connectFirehoseStream';
    description: 'Opens a Jetstream WebSocket connection to the configured wss:// URL and begins ingesting com.etzhayyim.kg.* commits with exponential-backoff reconnect.';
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
