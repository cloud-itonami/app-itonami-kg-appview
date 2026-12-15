import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kg-appview under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTriplestoreNode = defineObject({
  apiName: "TriplestoreNode",
  displayName: "Graph Node",
  pluralDisplayName: "Graph Nodes",
  description: "A subject or object node materialized in the OxiGraph in-memory triplestore from kg.node records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iri: str(),
    label: str(),
    nodeType: str(),
    predicateCount: int(),
    lastMaterializedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriplestoreEdge = defineObject({
  apiName: "TriplestoreEdge",
  displayName: "Graph Edge",
  pluralDisplayName: "Graph Edges",
  description: "A predicate edge connecting two nodes, materialized from kg.edge records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    predicateIri: str(),
    subjectIri: str(),
    objectIri: str(),
    edgeWeight: dbl(),
    lastMaterializedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColdStartSource = defineObject({
  apiName: "ColdStartSource",
  displayName: "Cold-Start Source",
  pluralDisplayName: "Cold-Start Sources",
  description: "A source used to bootstrap the in-memory triplestore at startup (K2.a projector directory, K3.a snapshot bundle, or K2.c firehose).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceKind: str(),
    sourceUri: str(),
    adrStage: str(),
    isActive: bool(),
    loadedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFirehoseStream = defineObject({
  apiName: "FirehoseStream",
  displayName: "Jetstream Firehose Stream",
  pluralDisplayName: "Jetstream Firehose Streams",
  description: "A Jetstream-format WebSocket connection emitting com.etzhayyim.kg.* commits for live graph updates (K2.c path).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    streamUrl: str(),
    connectionState: str(),
    reconnectAttempt: int(),
    commitCount: int(),
    lastCommitAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSparqlEndpoint = defineObject({
  apiName: "SparqlEndpoint",
  displayName: "SPARQL Endpoint",
  pluralDisplayName: "SPARQL Endpoints",
  description: "An HTTP surface exposing SPARQL 1.1 Protocol queries (SELECT, ASK, CONSTRUCT, DESCRIBE) over the in-memory graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    httpMethod: str(),
    updateRejected: bool(),
    queryCount: int(),
    lastQueryAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcFacade = defineObject({
  apiName: "XrpcFacade",
  displayName: "XRPC Facade",
  pluralDisplayName: "XRPC Facades",
  description: "ATProto XRPC endpoint conforming to the com.etzhayyim.kg.query lexicon, providing the same SPARQL behavior over a structured JSON envelope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    xrpcPath: str(),
    lexiconId: str(),
    responseFormat: str(),
    callCount: int(),
    lastCallAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeHasEdge = defineLink({
  apiName: "nodeHasEdge",
  one: {
    object: objTriplestoreNode,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreEdge,
    metadata: {
      apiName: "subjectNode",
      displayName: "subjectNode",
      pluralDisplayName: "subjectNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkColdStartSourceMaterializesNode = defineLink({
  apiName: "coldStartSourceMaterializesNode",
  one: {
    object: objColdStartSource,
    metadata: {
      apiName: "materializedNodes",
      displayName: "materializedNodes",
      pluralDisplayName: "materializedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreNode,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFirehoseStreamFeedsNode = defineLink({
  apiName: "firehoseStreamFeedsNode",
  one: {
    object: objFirehoseStream,
    metadata: {
      apiName: "fedNodes",
      displayName: "fedNodes",
      pluralDisplayName: "fedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreNode,
    metadata: {
      apiName: "stream",
      displayName: "stream",
      pluralDisplayName: "stream",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSparqlEndpointServesNode = defineLink({
  apiName: "sparqlEndpointServesNode",
  one: {
    object: objSparqlEndpoint,
    metadata: {
      apiName: "queriedNodes",
      displayName: "queriedNodes",
      pluralDisplayName: "queriedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreNode,
    metadata: {
      apiName: "endpoint",
      displayName: "endpoint",
      pluralDisplayName: "endpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkXrpcFacadeDelegatesToEndpoint = defineLink({
  apiName: "xrpcFacadeDelegatesToEndpoint",
  one: {
    object: objXrpcFacade,
    metadata: {
      apiName: "delegatedEndpoints",
      displayName: "delegatedEndpoints",
      pluralDisplayName: "delegatedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSparqlEndpoint,
    metadata: {
      apiName: "facade",
      displayName: "facade",
      pluralDisplayName: "facade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionReloadProjectorDirectory = defineCreateObjectAction({
  objectType: objColdStartSource,
  apiName: "reload-projector-directory",
  displayName: "Reload Projector Directory",
  description: "Re-loads all kg.node and kg.edge JSON files from a kg-projector out/ directory into the OxiGraph MemoryStore (K2.a cold-start path).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceKind: reqStr(),
    sourceUri: reqStr(),
    adrStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReplaySnapshotBundle = defineCreateObjectAction({
  objectType: objColdStartSource,
  apiName: "replay-snapshot-bundle",
  displayName: "Replay Snapshot Bundle",
  description: "Replays a kg-projector bundle.jsonl (one record per line) into the triplestore as the K3.a substrate-anchored replay primitive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceKind: reqStr(),
    sourceUri: reqStr(),
    adrStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConnectFirehoseStream = defineCreateObjectAction({
  objectType: objFirehoseStream,
  apiName: "connect-firehose-stream",
  displayName: "Connect Firehose Stream",
  description: "Opens a Jetstream WebSocket connection to the configured wss:// URL and begins ingesting com.etzhayyim.kg.* commits with exponential-backoff reconnect.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    streamUrl: reqStr(),
    connectionState: reqStr(),
    reconnectAttempt: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectSparqlUpdate = defineCreateObjectAction({
  objectType: objSparqlEndpoint,
  apiName: "reject-sparql-update",
  displayName: "Reject SPARQL Update",
  description: "Enforces the read-only invariant by rejecting any SPARQL UPDATE keyword with HTTP 403.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    httpMethod: reqStr(),
    updateRejected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateXrpcLexicon = defineCreateObjectAction({
  objectType: objXrpcFacade,
  apiName: "validate-xrpc-lexicon",
  displayName: "Validate XRPC Lexicon",
  description: "Validates an incoming XRPC request envelope against the com.etzhayyim.kg.query lexicon schema before delegating to the SPARQL endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    xrpcPath: reqStr(),
    lexiconId: reqStr(),
    responseFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
