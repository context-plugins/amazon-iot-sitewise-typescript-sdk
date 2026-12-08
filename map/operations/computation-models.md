<!-- Generated file — do not edit; regenerated with the SDK. -->

# ComputationModels — operations

Accessor: `client.computationModels` · Source: `src/resources/computation-models.ts` · 6 operations · Request and error types: namespace `ComputationModels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createComputationModel

- **Signature**: `createComputationModel(request?: ComputationModels.CreateComputationModelRequest, options?: RequestOptions): ApiPromise<CreateComputationModelResponse, ComputationModels.CreateComputationModelError>`
- **Wire**: `POST /computation-models`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateComputationModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `ComputationModels.CreateComputationModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ComputationModels.CreateComputationModelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ComputationModelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ComputationModelsRequest` | `computationModelsRequestSchema` | `src/models/computation-models-request.ts` |
| `CreateComputationModelResponse` | `createComputationModelResponseSchema` | `src/models/create-computation-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteComputationModel

- **Signature**: `deleteComputationModel(request: ComputationModels.DeleteComputationModelRequest, options?: RequestOptions): ApiPromise<DeleteComputationModelResponse, ComputationModels.DeleteComputationModelError>`
- **Wire**: `DELETE /computation-models/{computationModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteComputationModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `ComputationModels.DeleteComputationModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ComputationModels.DeleteComputationModelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `computationModelId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteComputationModelResponse` | `deleteComputationModelResponseSchema` | `src/models/delete-computation-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeComputationModel

- **Signature**: `describeComputationModel(request: ComputationModels.DescribeComputationModelRequest, options?: RequestOptions): ApiPromise<DescribeComputationModelResponse, ComputationModels.DescribeComputationModelError>`
- **Wire**: `GET /computation-models/{computationModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeComputationModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `ComputationModels.DescribeComputationModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ComputationModels.DescribeComputationModelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `computationModelId` | `path` | `string` | yes |
| `computationModelVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeComputationModelResponse` | `describeComputationModelResponseSchema` | `src/models/describe-computation-model-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listComputationModelDataBindingUsages

- **Signature**: `listComputationModelDataBindingUsages(request?: ComputationModels.ListComputationModelDataBindingUsagesRequest, options?: RequestOptions): ApiPromise<ListComputationModelDataBindingUsagesResponse, ComputationModels.ListComputationModelDataBindingUsagesError>`
- **Wire**: `POST /computation-models/data-binding-usages`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListComputationModelDataBindingUsagesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `ComputationModels.ListComputationModelDataBindingUsagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ComputationModels.ListComputationModelDataBindingUsagesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ComputationModelsDataBindingUsagesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ComputationModelsDataBindingUsagesRequest` | `computationModelsDataBindingUsagesRequestSchema` | `src/models/computation-models-data-binding-usages-request.ts` |
| `ListComputationModelDataBindingUsagesResponse` | `listComputationModelDataBindingUsagesResponseSchema` | `src/models/list-computation-model-data-binding-usages-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listComputationModels

- **Signature**: `listComputationModels(request?: ComputationModels.ListComputationModelsRequest, options?: RequestOptions): ApiPromise<ListComputationModelsResponse, ComputationModels.ListComputationModelsError>`
- **Wire**: `GET /computation-models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListComputationModelsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `ComputationModels.ListComputationModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ComputationModels.ListComputationModelsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `computationModelType` | `query` | `ComputationModelType` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ComputationModelType` | `computationModelTypeSchema` | `src/models/computation-model-type.ts` |
| `ListComputationModelsResponse` | `listComputationModelsResponseSchema` | `src/models/list-computation-models-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateComputationModel

- **Signature**: `updateComputationModel(request: ComputationModels.UpdateComputationModelRequest, options?: RequestOptions): ApiPromise<UpdateComputationModelResponse, ComputationModels.UpdateComputationModelError>`
- **Wire**: `POST /computation-models/{computationModelId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateComputationModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `ComputationModels.UpdateComputationModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ComputationModels.UpdateComputationModelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `computationModelId` | `path` | `string` | yes |
| `body` | `body` | `ComputationModelsRequestUpdateComputationModel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ComputationModelsRequestUpdateComputationModel` | `computationModelsRequestUpdateComputationModelSchema` | `src/models/computation-models-request-update-computation-model.ts` |
| `UpdateComputationModelResponse` | `updateComputationModelResponseSchema` | `src/models/update-computation-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

