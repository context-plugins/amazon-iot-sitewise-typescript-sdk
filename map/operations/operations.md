<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 9 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeComputationModelExecutionSummary

- **Signature**: `describeComputationModelExecutionSummary(request: Operations.DescribeComputationModelExecutionSummaryRequest, options?: RequestOptions): ApiPromise<DescribeComputationModelExecutionSummaryResponse, Operations.DescribeComputationModelExecutionSummaryError>`
- **Wire**: `GET /computation-models/{computationModelId}/execution-summary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeComputationModelExecutionSummaryResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.DescribeComputationModelExecutionSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeComputationModelExecutionSummaryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `computationModelId` | `path` | `string` | yes |
| `resolveToResourceType` | `query` | `ResolveToResourceType` | no |
| `resolveToResourceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResolveToResourceType` | `resolveToResourceTypeSchema` | `src/models/resolve-to-resource-type.ts` |
| `DescribeComputationModelExecutionSummaryResponse` | `describeComputationModelExecutionSummaryResponseSchema` | `src/models/describe-computation-model-execution-summary-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCaptureData

- **Signature**: `getCaptureData(request: Operations.GetCaptureDataRequest, options?: RequestOptions): ApiPromise<GetCaptureDataResponse, Operations.GetCaptureDataError>`
- **Wire**: `POST /workspaces/{workspaceName}/get-capture-data`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCaptureDataResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.GetCaptureDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCaptureDataRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesGetCaptureDataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesGetCaptureDataRequest` | `workspacesGetCaptureDataRequestSchema` | `src/models/workspaces-get-capture-data-request.ts` |
| `GetCaptureDataResponse` | `getCaptureDataResponseSchema` | `src/models/get-capture-data-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getQueryResults

- **Signature**: `getQueryResults(request: Operations.GetQueryResultsRequest, options?: RequestOptions): ApiPromise<GetQueryResultsResponse, Operations.GetQueryResultsError>`
- **Wire**: `GET /workspaces/{workspaceName}/queries/{queryId}/results`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetQueryResultsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.GetQueryResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetQueryResultsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `queryId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetQueryResultsResponse` | `getQueryResultsResponseSchema` | `src/models/get-query-results-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSearchResults

- **Signature**: `getSearchResults(request: Operations.GetSearchResultsRequest, options?: RequestOptions): ApiPromise<GetSearchResultsResponse, Operations.GetSearchResultsError>`
- **Wire**: `GET /workspaces/{workspaceName}/searches/{searchId}/results`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSearchResultsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.GetSearchResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSearchResultsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `searchId` | `path` | `string` | yes |
| `workspaceName` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSearchResultsResponse` | `getSearchResultsResponseSchema` | `src/models/get-search-results-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### invokeAssistant

- **Signature**: `invokeAssistant(request?: Operations.InvokeAssistantRequest, options?: RequestOptions): ApiPromise<InvokeAssistantResponse, Operations.InvokeAssistantError>`
- **Wire**: `POST /assistant/invocation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InvokeAssistantResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.InvokeAssistantError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.InvokeAssistantRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssistantInvocationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssistantInvocationRequest` | `assistantInvocationRequestSchema` | `src/models/assistant-invocation-request.ts` |
| `InvokeAssistantResponse` | `invokeAssistantResponseSchema` | `src/models/invoke-assistant-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetRelationships2

- **Signature**: `listAssetRelationships2(request: Operations.ListAssetRelationships2Request, options?: RequestOptions): ApiPromise<ListAssetRelationshipsResponse, Operations.ListAssetRelationships2Error>`
- **Wire**: `GET /assets/{assetId}/assetRelationships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetRelationshipsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.ListAssetRelationships2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssetRelationships2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `traversalType` | `query` | `TraversalType` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TraversalType` | `traversalTypeSchema` | `src/models/traversal-type.ts` |
| `ListAssetRelationshipsResponse` | `listAssetRelationshipsResponseSchema` | `src/models/list-asset-relationships-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listCompositionRelationships

- **Signature**: `listCompositionRelationships(request: Operations.ListCompositionRelationshipsRequest, options?: RequestOptions): ApiPromise<ListCompositionRelationshipsResponse, Operations.ListCompositionRelationshipsError>`
- **Wire**: `GET /asset-models/{assetModelId}/composition-relationships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCompositionRelationshipsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.ListCompositionRelationshipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCompositionRelationshipsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCompositionRelationshipsResponse` | `listCompositionRelationshipsResponseSchema` | `src/models/list-composition-relationships-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listComputationModelResolveToResources

- **Signature**: `listComputationModelResolveToResources(request: Operations.ListComputationModelResolveToResourcesRequest, options?: RequestOptions): ApiPromise<ListComputationModelResolveToResourcesResponse, Operations.ListComputationModelResolveToResourcesError>`
- **Wire**: `GET /computation-models/{computationModelId}/resolve-to-resources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListComputationModelResolveToResourcesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.ListComputationModelResolveToResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListComputationModelResolveToResourcesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `computationModelId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListComputationModelResolveToResourcesResponse` | `listComputationModelResolveToResourcesResponseSchema` | `src/models/list-computation-model-resolve-to-resources-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDatasetDataSegmentRelationships

- **Signature**: `listDatasetDataSegmentRelationships(request: Operations.ListDatasetDataSegmentRelationshipsRequest, options?: RequestOptions): ApiPromise<ListDatasetDataSegmentRelationshipsResponse, Operations.ListDatasetDataSegmentRelationshipsError>`
- **Wire**: `GET /datasets/{datasetId}/data-segment-relationships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetDataSegmentRelationshipsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Operations.ListDatasetDataSegmentRelationshipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListDatasetDataSegmentRelationshipsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `workspaceName` | `query` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDatasetDataSegmentRelationshipsResponse` | `listDatasetDataSegmentRelationshipsResponseSchema` | `src/models/list-dataset-data-segment-relationships-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

