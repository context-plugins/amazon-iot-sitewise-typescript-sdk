<!-- Generated file — do not edit; regenerated with the SDK. -->

# Cancel — operations

Accessor: `client.cancel` · Source: `src/resources/cancel.ts` · 3 operations · Request and error types: namespace `Cancel`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelEnrichmentJob

- **Signature**: `cancelEnrichmentJob(request: Cancel.CancelEnrichmentJobRequest, options?: RequestOptions): ApiPromise<CancelEnrichmentJobResponse, Cancel.CancelEnrichmentJobError>`
- **Wire**: `POST /workspaces/{workspaceName}/enrichment-jobs/{jobId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelEnrichmentJobResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Cancel.CancelEnrichmentJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cancel.CancelEnrichmentJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelEnrichmentJobResponse` | `cancelEnrichmentJobResponseSchema` | `src/models/cancel-enrichment-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### cancelPipelineExecution

- **Signature**: `cancelPipelineExecution(request: Cancel.CancelPipelineExecutionRequest, options?: RequestOptions): ApiPromise<CancelPipelineExecutionResponse, Cancel.CancelPipelineExecutionError>`
- **Wire**: `POST /workspaces/{workspaceName}/pipelines/{pipelineName}/executions/{pipelineExecutionId}/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelPipelineExecutionResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Cancel.CancelPipelineExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cancel.CancelPipelineExecutionRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `pipelineName` | `path` | `string` | yes |
| `pipelineExecutionId` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest` | `workspacesPipelinesExecutionsPipelineExecutionIdCancelRequestSchema` | `src/models/workspaces-pipelines-executions-pipeline-execution-id-cancel-request.ts` |
| `CancelPipelineExecutionResponse` | `cancelPipelineExecutionResponseSchema` | `src/models/cancel-pipeline-execution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### cancelQuery

- **Signature**: `cancelQuery(request: Cancel.CancelQueryRequest, options?: RequestOptions): ApiPromise<CancelQueryResponse, Cancel.CancelQueryError>`
- **Wire**: `POST /workspaces/{workspaceName}/queries/{queryId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelQueryResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Cancel.CancelQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cancel.CancelQueryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `queryId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelQueryResponse` | `cancelQueryResponseSchema` | `src/models/cancel-query-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

