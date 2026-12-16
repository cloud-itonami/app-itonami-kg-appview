import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objColdStartSource = defineObject({
  apiName: "ColdStartSource",
  displayName: "Cold Start Source",
  pluralDisplayName: "Cold Start Sources",
  description: "A cold-start ingestion source for the OxiGraph MemoryStore, representing one of the three substrate-anchored loading paths defined in ADR-2605190900 (K2.a projector directory, K3.a",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceKind: str(),
    sourcePath: str(),
    recordCount: int(),
    loadedAt: ts(),
    isDefault: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFirehoseStream = defineObject({
  apiName: "FirehoseStream",
  displayName: "Firehose Stream",
  pluralDisplayName: "Firehose Streams",
  description: "A Jetstream-format WebSocket connection emitting com.etzhayyim.kg.* commits for live graph updates (K2.c path). Tracks connection lifecycle, backoff state, and commit throughput.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    streamUrl: str(),
    connectionState: str(),
    commitCount: int(),
    lastCommitAt: ts(),
    backoffAttempt: int(),
    isEnabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriplestoreNode = defineObject({
  apiName: "TriplestoreNode",
  displayName: "Triplestore Node",
  pluralDisplayName: "Triplestore Nodes",
  description: "A subject or object node in the OxiGraph in-memory triplestore, representing a kg.node record from the etzhayyim Knowledge Graph projector output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iri: str(),
    nodeType: str(),
    predicateCount: int(),
    ingestedAt: ts(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriplestoreEdge = defineObject({
  apiName: "TriplestoreEdge",
  displayName: "Triplestore Edge",
  pluralDisplayName: "Triplestore Edges",
  description: "A predicate edge connecting two nodes in the OxiGraph triplestore, representing a kg.edge record with subject-predicate-object triple semantics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    predicateIri: str(),
    objectValue: str(),
    ingestedAt: ts(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSparqlEndpoint = defineObject({
  apiName: "SparqlEndpoint",
  displayName: "SPARQL Endpoint",
  pluralDisplayName: "SPARQL Endpoints",
  description: "The HTTP-exposed SPARQL 1.1 Protocol endpoint supporting SELECT, ASK, CONSTRUCT, and DESCRIBE operations. UPDATE keywords are rejected with HTTP 403.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    supportedMethods: str(),
    updateRejected: bool(),
    requestCount: int(),
    lastRequestAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcFacade = defineObject({
  apiName: "XrpcFacade",
  displayName: "XRPC Facade",
  pluralDisplayName: "XRPC Facades",
  description: "ATProto XRPC facade endpoint exposing com.etzhayyim.kg.query with the same SPARQL semantics, providing a lexicon-governed query interface over the Knowledge Graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconId: str(),
    facadePath: str(),
    lexiconValidated: bool(),
    requestCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceIngestsNode = defineLink({
  apiName: "sourceIngestsNode",
  one: {
    object: objColdStartSource,
    metadata: {
      apiName: "ingestedNodes",
      displayName: "ingestedNodes",
      pluralDisplayName: "ingestedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreNode,
    metadata: {
      apiName: "ingestingSource",
      displayName: "ingestingSource",
      pluralDisplayName: "ingestingSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceIngestsEdge = defineLink({
  apiName: "sourceIngestsEdge",
  one: {
    object: objColdStartSource,
    metadata: {
      apiName: "ingestedEdges",
      displayName: "ingestedEdges",
      pluralDisplayName: "ingestedEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreEdge,
    metadata: {
      apiName: "ingestingSource",
      displayName: "ingestingSource",
      pluralDisplayName: "ingestingSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeConnectedByEdge = defineLink({
  apiName: "nodeConnectedByEdge",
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
      apiName: "connectedNode",
      displayName: "connectedNode",
      pluralDisplayName: "connectedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFirehoseUpdatesNode = defineLink({
  apiName: "firehoseUpdatesNode",
  one: {
    object: objFirehoseStream,
    metadata: {
      apiName: "updatedNodes",
      displayName: "updatedNodes",
      pluralDisplayName: "updatedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreNode,
    metadata: {
      apiName: "updatingStream",
      displayName: "updatingStream",
      pluralDisplayName: "updatingStream",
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
      apiName: "servedNodes",
      displayName: "servedNodes",
      pluralDisplayName: "servedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriplestoreNode,
    metadata: {
      apiName: "servingEndpoint",
      displayName: "servingEndpoint",
      pluralDisplayName: "servingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kgAppviewLexiconToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kgAppviewLexiconGovernedRecords",
      displayName: "kgAppviewLexiconGovernedRecords",
      pluralDisplayName: "kgAppviewLexiconGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColdStartSource,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kgAppviewLexiconToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kgAppviewLexiconDomainItems",
      displayName: "kgAppviewLexiconDomainItems",
      pluralDisplayName: "kgAppviewLexiconDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColdStartSource,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionConnectFirehoseStream = defineCreateObjectAction({
  objectType: objFirehoseStream,
  apiName: "connect-firehose-stream",
  displayName: "Connect Firehose Stream",
  description: "Initiates a Jetstream WebSocket connection to the specified wss:// endpoint, enabling live com.etzhayyim.kg.* commit ingestion into the OxiGraph MemoryStore with exponential backof",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    streamUrl: reqStr(),
    connectionState: reqStr(),
    commitCount: reqInt(),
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
  description: "Enforces the read-only SPARQL policy by rejecting any request containing UPDATE keywords (INSERT, DELETE, LOAD, CLEAR, DROP, GRAPH) with HTTP 403, preserving the ephemeral no-durab",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    supportedMethods: reqStr(),
    updateRejected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReloadProjectorDirectory = defineCreateObjectAction({
  objectType: objColdStartSource,
  apiName: "reload-projector-directory",
  displayName: "Reload Projector Directory",
  description: "Re-ingests all kg.node and kg.edge records from the specified kg-projector out/ directory tree into the OxiGraph MemoryStore, replacing any previously loaded data (K2.a default beh",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceKind: reqStr(),
    sourcePath: reqStr(),
    recordCount: reqInt(),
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
  description: "Loads a kg-projector bundle.jsonl file (one record per line) into the MemoryStore as a substrate-anchored replay primitive (K3.a path), enabling deterministic state reconstruction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceKind: reqStr(),
    sourcePath: reqStr(),
    recordCount: reqInt(),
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
  description: "Runs lexicon validation against the com.etzhayyim.kg.query ATProto XRPC definition, computing a SHA-256 validation digest and updating the lexiconValidated flag to bind VALIDATE_ON",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lexiconId: reqStr(),
    facadePath: reqStr(),
    lexiconValidated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
