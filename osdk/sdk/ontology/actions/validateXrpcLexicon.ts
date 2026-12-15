import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateXrpcLexicon {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callCount: {
      displayName: 'CallCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastCallAt: {
      displayName: 'LastCallAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lexiconId: {
      displayName: 'LexiconId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseFormat: {
      displayName: 'ResponseFormat';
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
    xrpcPath: {
      displayName: 'XrpcPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Validates an incoming XRPC request envelope against the com.etzhayyim.kg.query lexicon schema before delegating to the SPARQL endpoint.
   */
  export interface Params {
    readonly callCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCallAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lexiconId: ActionParam.PrimitiveType<'string'>;

    readonly responseFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly xrpcPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates an incoming XRPC request envelope against the com.etzhayyim.kg.query lexicon schema before delegating to the SPARQL endpoint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateXrpcLexicon.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateXrpcLexicon.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates an incoming XRPC request envelope against the com.etzhayyim.kg.query lexicon schema before delegating to the SPARQL endpoint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [callCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCallAt]
 * @param {ActionParam.PrimitiveType<"string">} lexiconId
 * @param {ActionParam.PrimitiveType<"string">} responseFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} xrpcPath
 */
export interface validateXrpcLexicon extends ActionDefinition<validateXrpcLexicon.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateXrpcLexicon';
    description: 'Validates an incoming XRPC request envelope against the com.etzhayyim.kg.query lexicon schema before delegating to the SPARQL endpoint.';
    displayName: 'Validate XRPC Lexicon';
    modifiedEntities: {
      XrpcFacade: {
        created: true;
        modified: false;
      };
    };
    parameters: validateXrpcLexicon.ParamsDefinition;
    rid: 'ri.action.validate-xrpc-lexicon';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-xrpc-lexicon';

    signatures: validateXrpcLexicon.Signatures;
  };
  apiName: 'validateXrpcLexicon';
  type: 'action';
  unsanitizedApiName: 'validate-xrpc-lexicon';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateXrpcLexicon: validateXrpcLexicon = {
  apiName: 'validateXrpcLexicon',
  type: 'action',
  unsanitizedApiName: 'validate-xrpc-lexicon',
  osdkMetadata: $osdkMetadata,
};
