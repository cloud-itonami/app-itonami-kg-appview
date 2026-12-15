export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kg-appview" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kg-appview-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kgappview" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKgAppview" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Knowledge Graph AppView" as const;
export const ONTOLOGY_SUMMARY = "Ephemeral in-memory SPARQL AppView ontology for the etzhayyim Knowledge Graph, covering triplestore nodes, edges, cold-start sources, live-update firehose streams, and SPARQL query surfaces." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kg-appview-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TriplestoreNode": "entityId",
  "TriplestoreEdge": "entityId",
  "ColdStartSource": "entityId",
  "FirehoseStream": "entityId",
  "SparqlEndpoint": "entityId",
  "XrpcFacade": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "reload-projector-directory": {
    "objectType": "ColdStartSource",
    "primaryKey": "entityId"
  },
  "replay-snapshot-bundle": {
    "objectType": "ColdStartSource",
    "primaryKey": "entityId"
  },
  "connect-firehose-stream": {
    "objectType": "FirehoseStream",
    "primaryKey": "entityId"
  },
  "reject-sparql-update": {
    "objectType": "SparqlEndpoint",
    "primaryKey": "entityId"
  },
  "validate-xrpc-lexicon": {
    "objectType": "XrpcFacade",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
