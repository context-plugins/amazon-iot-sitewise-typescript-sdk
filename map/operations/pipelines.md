<!-- Generated file — do not edit; regenerated with the SDK. -->

# Pipelines — operations

Accessor: `client.pipelines` · Source: `src/resources/pipelines.ts` · 5 operations · Request and error types: namespace `Pipelines`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPipeline

- **Signature**: `createPipeline(request: Pipelines.CreatePipelineRequest, options?: RequestOptions): ApiPromise<CreatePipelineResponse, Pipelines.CreatePipelineError>`
- **Wire**: `POST /workspaces/{workspaceName}/pipelines`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePipelineResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Pipelines.CreatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.CreatePipelineRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesPipelinesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPipelinesRequest` | `workspacesPipelinesRequestSchema` | `src/models/workspaces-pipelines-request.ts` |
| `CreatePipelineResponse` | `createPipelineResponseSchema` | `src/models/create-pipeline-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deletePipeline

- **Signature**: `deletePipeline(request: Pipelines.DeletePipelineRequest, options?: RequestOptions): ApiPromise<DeletePipelineResponse, Pipelines.DeletePipelineError>`
- **Wire**: `DELETE /workspaces/{workspaceName}/pipelines/{pipelineName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePipelineResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Pipelines.DeletePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.DeletePipelineRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `pipelineName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePipelineResponse` | `deletePipelineResponseSchema` | `src/models/delete-pipeline-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describePipeline

- **Signature**: `describePipeline(request: Pipelines.DescribePipelineRequest, options?: RequestOptions): ApiPromise<DescribePipelineResponse, Pipelines.DescribePipelineError>`
- **Wire**: `GET /workspaces/{workspaceName}/pipelines/{pipelineName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePipelineResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Pipelines.DescribePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.DescribePipelineRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `pipelineName` | `path` | `string` | yes |
| `version` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePipelineResponse` | `describePipelineResponseSchema` | `src/models/describe-pipeline-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPipelines

- **Signature**: `listPipelines(request: Pipelines.ListPipelinesRequest, options?: RequestOptions): ApiPromise<ListPipelinesResponse, Pipelines.ListPipelinesError>`
- **Wire**: `GET /workspaces/{workspaceName}/pipelines`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPipelinesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Pipelines.ListPipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.ListPipelinesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPipelinesResponse` | `listPipelinesResponseSchema` | `src/models/list-pipelines-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePipeline

- **Signature**: `updatePipeline(request: Pipelines.UpdatePipelineRequest, options?: RequestOptions): ApiPromise<UpdatePipelineResponse, Pipelines.UpdatePipelineError>`
- **Wire**: `PUT /workspaces/{workspaceName}/pipelines/{pipelineName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePipelineResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Pipelines.UpdatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.UpdatePipelineRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `pipelineName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesPipelinesRequestUpdatePipeline` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPipelinesRequestUpdatePipeline` | `workspacesPipelinesRequestUpdatePipelineSchema` | `src/models/workspaces-pipelines-request-update-pipeline.ts` |
| `UpdatePipelineResponse` | `updatePipelineResponseSchema` | `src/models/update-pipeline-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

