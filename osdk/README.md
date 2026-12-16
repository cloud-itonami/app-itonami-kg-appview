<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kg-appview — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kg-appview-v1`
- **Display Name**: Etzhayyim Knowledge Graph AppView
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kgAppviewLexiconToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kgAppviewLexiconToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ColdStartSource` (PK: `entityId`) — A cold-start ingestion source for the OxiGraph MemoryStore, representing one of the three substrate-anchored loading paths defined in ADR-2605190900 (K2.a projector directory, K3.a
- `FirehoseStream` (PK: `entityId`) — A Jetstream-format WebSocket connection emitting com.etzhayyim.kg.* commits for live graph updates (K2.c path). Tracks connection lifecycle, backoff state, and commit throughput.
- `TriplestoreNode` (PK: `entityId`) — A subject or object node in the OxiGraph in-memory triplestore, representing a kg.node record from the etzhayyim Knowledge Graph projector output.
- `TriplestoreEdge` (PK: `entityId`) — A predicate edge connecting two nodes in the OxiGraph triplestore, representing a kg.edge record with subject-predicate-object triple semantics.
- `SparqlEndpoint` (PK: `entityId`) — The HTTP-exposed SPARQL 1.1 Protocol endpoint supporting SELECT, ASK, CONSTRUCT, and DESCRIBE operations. UPDATE keywords are rejected with HTTP 403.
- `XrpcFacade` (PK: `entityId`) — ATProto XRPC facade endpoint exposing com.etzhayyim.kg.query with the same SPARQL semantics, providing a lexicon-governed query interface over the Knowledge Graph.
