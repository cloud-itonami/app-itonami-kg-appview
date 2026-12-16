export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kg-appview" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kg-appview-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kgappviewlexicon" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKgAppview" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Knowledge Graph AppView" as const;
export const ONTOLOGY_SUMMARY = "Ephemeral in-memory SPARQL AppView ontology for the etzhayyim Knowledge Graph, governing cold-start ingestion, live firehose streaming, triplestore topology, and XRPC lexicon validation across ADR-260" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kgAppviewLexiconToRepositoryAnchor",
    "fromObject": "ColdStartSource",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kgAppviewLexiconToCanonicalParent",
    "fromObject": "ColdStartSource",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kg-appview-lexicon-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ColdStartSource": "entityId",
  "FirehoseStream": "entityId",
  "TriplestoreNode": "entityId",
  "TriplestoreEdge": "entityId",
  "SparqlEndpoint": "entityId",
  "XrpcFacade": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "connect-firehose-stream": {
    "objectType": "FirehoseStream",
    "primaryKey": "entityId"
  },
  "reject-sparql-update": {
    "objectType": "SparqlEndpoint",
    "primaryKey": "entityId"
  },
  "reload-projector-directory": {
    "objectType": "ColdStartSource",
    "primaryKey": "entityId"
  },
  "replay-snapshot-bundle": {
    "objectType": "ColdStartSource",
    "primaryKey": "entityId"
  },
  "validate-xrpc-lexicon": {
    "objectType": "XrpcFacade",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
