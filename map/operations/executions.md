<!-- Generated file — do not edit; regenerated with the SDK. -->

# Executions — operations

Accessor: `client.executions` · Source: `src/resources/executions.ts` · 5 operations · Request and error types: namespace `Executions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeExecution

- **Signature**: `describeExecution(request: Executions.DescribeExecutionRequest, options?: RequestOptions): ApiPromise<DescribeExecutionResponse, Executions.DescribeExecutionError>`
- **Wire**: `GET /executions/{executionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeExecutionResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Executions.DescribeExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.DescribeExecutionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `executionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeExecutionResponse` | `describeExecutionResponseSchema` | `src/models/describe-execution-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describePipelineExecution

- **Signature**: `describePipelineExecution(request: Executions.DescribePipelineExecutionRequest, options?: RequestOptions): ApiPromise<DescribePipelineExecutionResponse, Executions.DescribePipelineExecutionError>`
- **Wire**: `GET /workspaces/{workspaceName}/pipelines/{pipelineName}/executions/{pipelineExecutionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePipelineExecutionResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Executions.DescribePipelineExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.DescribePipelineExecutionRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `pipelineName` | `path` | `string` | yes |
| `pipelineExecutionId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePipelineExecutionResponse` | `describePipelineExecutionResponseSchema` | `src/models/describe-pipeline-execution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listExecutions

- **Signature**: `listExecutions(request: Executions.ListExecutionsRequest, options?: RequestOptions): ApiPromise<ListExecutionsResponse, Executions.ListExecutionsError>`
- **Wire**: `GET /executions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListExecutionsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Executions.ListExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.ListExecutionsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetResourceType` | `query` | `TargetResourceType` | yes |
| `targetResourceId` | `query` | `string` | yes |
| `resolveToResourceType` | `query` | `ResolveToResourceType` | no |
| `resolveToResourceId` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `actionType` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetResourceType` | `targetResourceTypeSchema` | `src/models/target-resource-type.ts` |
| `ResolveToResourceType` | `resolveToResourceTypeSchema` | `src/models/resolve-to-resource-type.ts` |
| `ListExecutionsResponse` | `listExecutionsResponseSchema` | `src/models/list-executions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPipelineExecutions

- **Signature**: `listPipelineExecutions(request: Executions.ListPipelineExecutionsRequest, options?: RequestOptions): ApiPromise<ListPipelineExecutionsResponse, Executions.ListPipelineExecutionsError>`
- **Wire**: `GET /workspaces/{workspaceName}/pipelines/{pipelineName}/executions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPipelineExecutionsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Executions.ListPipelineExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.ListPipelineExecutionsRequest` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `pipelineName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `state` | `query` | `StateListPipelineExecutions` | no |
| `startTimeAfter` | `query` | `Date` (date-time) | no |
| `startTimeBefore` | `query` | `Date` (date-time) | no |
| `endTimeAfter` | `query` | `Date` (date-time) | no |
| `endTimeBefore` | `query` | `Date` (date-time) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StateListPipelineExecutions` | `stateListPipelineExecutionsSchema` | `src/models/state-list-pipeline-executions.ts` |
| `ListPipelineExecutionsResponse` | `listPipelineExecutionsResponseSchema` | `src/models/list-pipeline-executions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startPipelineExecution

- **Signature**: `startPipelineExecution(request: Executions.StartPipelineExecutionRequest, options?: RequestOptions): ApiPromise<StartPipelineExecutionResponse, Executions.StartPipelineExecutionError>`
- **Wire**: `POST /workspaces/{workspaceName}/pipelines/{pipelineName}/executions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartPipelineExecutionResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Executions.StartPipelineExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Executions.StartPipelineExecutionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `pipelineName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesPipelinesExecutionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesPipelinesExecutionsRequest` | `workspacesPipelinesExecutionsRequestSchema` | `src/models/workspaces-pipelines-executions-request.ts` |
| `StartPipelineExecutionResponse` | `startPipelineExecutionResponseSchema` | `src/models/start-pipeline-execution-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

