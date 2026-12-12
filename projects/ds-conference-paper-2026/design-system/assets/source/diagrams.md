# Conference paper — print-layout Mermaid figures

These are explicit print-layout transformations under scoped strategy `dec_1cb7becb4d2e4d87ad5db46b0ce9`, not unchanged architect output. Original sources, response provenance and first rendered assets are preserved under the respective `original/` subtrees. Node identities, named concepts, edge directions and edge labels remain semantically identical. Only layout direction, label line wrapping and the feedback diagram's rendering family were changed. Colours and font family remain from the live OPEN MIND token extraction; a private theme config increases print-label size and adjusts spacing without editing the extracted theme.

## architecture-feedback
```mermaid architecture-feedback
%% Print-layout transform; original architect result is sequenceDiagram.
%% Same four conceptual elements and four named directed relationships.
flowchart TB
  accTitle: Executable architectural feedback
  accDescr: Intent supplies verifiable rules to Checks. Coding agent implements Implementation. Implementation is evaluated by Checks, which return violation feedback to Coding agent. A print-layout transformation of the original four-element interaction diagram, not empirical proof or complete delivery acceptance.
  n_intent["Intent"]
  n_checks["Checks"]
  n_agent["Coding agent"]
  n_implementation["Implementation"]
  n_intent -->|verifiable rules| n_checks
  n_agent -->|implements| n_implementation
  n_implementation -->|evaluate| n_checks
  n_checks -->|violation feedback| n_agent
```

## work-order-architecture
```mermaid work-order-architecture
%% Print-layout transform: LR -> TB; labels linewrapped, semantics unchanged.
flowchart TB
  accTitle: Work-order architecture — source-code dependencies
  accDescr: Source-code dependencies only, not runtime calls. HTTP adapter depends on Priority use case; Priority use case depends on Domain rules and Repository port; DB adapter implements the core-owned Repository port. Runtime use-case invocation through the port dispatches to the bound adapter, but is not depicted by the dependency arrows.
  n_http["HTTP adapter"]
  n_usecase["Priority<br/>use case"]
  n_domain["Domain rules"]
  n_port["Repository<br/>port"]
  n_db["DB adapter"]
  n_http -->|depends on| n_usecase
  n_usecase -->|depends on| n_domain
  n_usecase -->|depends on| n_port
  n_db -->|implements| n_port
```

## delivery-loop
```mermaid delivery-loop
%% Print-layout transform: LR -> TB; labels linewrapped, semantics unchanged.
flowchart TB
  accTitle: Engineering delivery loop
  accDescr: Intent leads to Constraints, Implementation and Verification. Failure returns through Feedback to Implementation. Verification leads to Accepted delivery only when acceptance conditions and required artifacts are satisfied; it does not itself authorize production deployment.
  n_intent["Intent"]
  n_constraints["Constraints"]
  n_implementation["Implementation"]
  n_verification["Verification"]
  n_feedback["Feedback"]
  n_delivery["Accepted<br/>delivery"]
  n_intent -->|flow| n_constraints
  n_constraints -->|flow| n_implementation
  n_implementation -->|flow| n_verification
  n_verification -->|failure| n_feedback
  n_feedback -->|correct| n_implementation
  n_verification -->|acceptance + artifacts| n_delivery
```
