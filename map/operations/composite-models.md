<!-- Generated file — do not edit; regenerated with the SDK. -->

# CompositeModels — operations

Accessor: `client.compositeModels` · Source: `src/resources/composite-models.ts` · 6 operations · Request and error types: namespace `CompositeModels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssetModelCompositeModel

- **Signature**: `createAssetModelCompositeModel(request: CompositeModels.CreateAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise<CreateAssetModelCompositeModelResponse, CompositeModels.CreateAssetModelCompositeModelError>`
- **Wire**: `POST /asset-models/{assetModelId}/composite-models`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssetModelCompositeModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `CompositeModels.CreateAssetModelCompositeModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"preconditionFailedException"` [412] `PreconditionFailedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompositeModels.CreateAssetModelCompositeModelRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetModelId` | `path` | — | `string` | yes |
| `ifMatch` | `header` | `If-Match` | `string` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |
| `matchForVersionType` | `header` | `Match-For-Version-Type` | `MatchForVersionType` | no |
| `body` | `body` | — | `AssetModelsCompositeModelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchForVersionType` | `matchForVersionTypeSchema` | `src/models/match-for-version-type.ts` |
| `AssetModelsCompositeModelsRequest` | `assetModelsCompositeModelsRequestSchema` | `src/models/asset-models-composite-models-request.ts` |
| `CreateAssetModelCompositeModelResponse` | `createAssetModelCompositeModelResponseSchema` | `src/models/create-asset-model-composite-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `PreconditionFailedException` | `preconditionFailedExceptionSchema` | `src/models/precondition-failed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAssetModelCompositeModel

- **Signature**: `deleteAssetModelCompositeModel(request: CompositeModels.DeleteAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise<DeleteAssetModelCompositeModelResponse, CompositeModels.DeleteAssetModelCompositeModelError>`
- **Wire**: `DELETE /asset-models/{assetModelId}/composite-models/{assetModelCompositeModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAssetModelCompositeModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `CompositeModels.DeleteAssetModelCompositeModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"preconditionFailedException"` [412] `PreconditionFailedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompositeModels.DeleteAssetModelCompositeModelRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetModelId` | `path` | — | `string` | yes |
| `assetModelCompositeModelId` | `path` | — | `string` | yes |
| `clientToken` | `query` | — | `string` | no |
| `ifMatch` | `header` | `If-Match` | `string` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |
| `matchForVersionType` | `header` | `Match-For-Version-Type` | `MatchForVersionType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchForVersionType` | `matchForVersionTypeSchema` | `src/models/match-for-version-type.ts` |
| `DeleteAssetModelCompositeModelResponse` | `deleteAssetModelCompositeModelResponseSchema` | `src/models/delete-asset-model-composite-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `PreconditionFailedException` | `preconditionFailedExceptionSchema` | `src/models/precondition-failed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAssetCompositeModel

- **Signature**: `describeAssetCompositeModel(request: CompositeModels.DescribeAssetCompositeModelRequest, options?: RequestOptions): ApiPromise<DescribeAssetCompositeModelResponse, CompositeModels.DescribeAssetCompositeModelError>`
- **Wire**: `GET /assets/{assetId}/composite-models/{assetCompositeModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAssetCompositeModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `CompositeModels.DescribeAssetCompositeModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompositeModels.DescribeAssetCompositeModelRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `assetCompositeModelId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAssetCompositeModelResponse` | `describeAssetCompositeModelResponseSchema` | `src/models/describe-asset-composite-model-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAssetModelCompositeModel

- **Signature**: `describeAssetModelCompositeModel(request: CompositeModels.DescribeAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise<DescribeAssetModelCompositeModelResponse, CompositeModels.DescribeAssetModelCompositeModelError>`
- **Wire**: `GET /asset-models/{assetModelId}/composite-models/{assetModelCompositeModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAssetModelCompositeModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `CompositeModels.DescribeAssetModelCompositeModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompositeModels.DescribeAssetModelCompositeModelRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `assetModelCompositeModelId` | `path` | `string` | yes |
| `assetModelVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAssetModelCompositeModelResponse` | `describeAssetModelCompositeModelResponseSchema` | `src/models/describe-asset-model-composite-model-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetModelCompositeModels

- **Signature**: `listAssetModelCompositeModels(request: CompositeModels.ListAssetModelCompositeModelsRequest, options?: RequestOptions): ApiPromise<ListAssetModelCompositeModelsResponse, CompositeModels.ListAssetModelCompositeModelsError>`
- **Wire**: `GET /asset-models/{assetModelId}/composite-models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetModelCompositeModelsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `CompositeModels.ListAssetModelCompositeModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompositeModels.ListAssetModelCompositeModelsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `assetModelVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAssetModelCompositeModelsResponse` | `listAssetModelCompositeModelsResponseSchema` | `src/models/list-asset-model-composite-models-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAssetModelCompositeModel

- **Signature**: `updateAssetModelCompositeModel(request: CompositeModels.UpdateAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise<UpdateAssetModelCompositeModelResponse, CompositeModels.UpdateAssetModelCompositeModelError>`
- **Wire**: `PUT /asset-models/{assetModelId}/composite-models/{assetModelCompositeModelId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssetModelCompositeModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `CompositeModels.UpdateAssetModelCompositeModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"preconditionFailedException"` [412] `PreconditionFailedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CompositeModels.UpdateAssetModelCompositeModelRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetModelId` | `path` | — | `string` | yes |
| `assetModelCompositeModelId` | `path` | — | `string` | yes |
| `ifMatch` | `header` | `If-Match` | `string` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |
| `matchForVersionType` | `header` | `Match-For-Version-Type` | `MatchForVersionType` | no |
| `body` | `body` | — | `AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchForVersionType` | `matchForVersionTypeSchema` | `src/models/match-for-version-type.ts` |
| `AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel` | `assetModelsCompositeModelsRequestUpdateAssetModelCompositeModelSchema` | `src/models/asset-models-composite-models-request-update-asset-model-composite-model.ts` |
| `UpdateAssetModelCompositeModelResponse` | `updateAssetModelCompositeModelResponseSchema` | `src/models/update-asset-model-composite-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `PreconditionFailedException` | `preconditionFailedExceptionSchema` | `src/models/precondition-failed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

