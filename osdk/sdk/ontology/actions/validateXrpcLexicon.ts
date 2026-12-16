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
    facadePath: {
      displayName: 'FacadePath';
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
    lexiconId: {
      displayName: 'LexiconId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lexiconValidated: {
      displayName: 'LexiconValidated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Runs lexicon validation against the com.etzhayyim.kg.query ATProto XRPC definition, computing a SHA-256 validation digest and updating the lexiconValidated flag to bind VALIDATE_ON
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facadePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lexiconId: ActionParam.PrimitiveType<'string'>;

    readonly lexiconValidated: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs lexicon validation against the com.etzhayyim.kg.query ATProto XRPC definition, computing a SHA-256 validation digest and updating the lexiconValidated flag to bind VALIDATE_ON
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
 * Runs lexicon validation against the com.etzhayyim.kg.query ATProto XRPC definition, computing a SHA-256 validation digest and updating the lexiconValidated flag to bind VALIDATE_ON
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facadePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lexiconId
 * @param {ActionParam.PrimitiveType<"boolean">} lexiconValidated
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [requestCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateXrpcLexicon extends ActionDefinition<validateXrpcLexicon.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateXrpcLexicon';
    description: 'Runs lexicon validation against the com.etzhayyim.kg.query ATProto XRPC definition, computing a SHA-256 validation digest and updating the lexiconValidated flag to bind VALIDATE_ON';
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
