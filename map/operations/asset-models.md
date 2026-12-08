<!-- Generated file — do not edit; regenerated with the SDK. -->

# AssetModels — operations

Accessor: `client.assetModels` · Source: `src/resources/asset-models.ts` · 7 operations · Request and error types: namespace `AssetModels`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssetModel

- **Signature**: `createAssetModel(request?: AssetModels.CreateAssetModelRequest, options?: RequestOptions): ApiPromise<CreateAssetModelResponse, AssetModels.CreateAssetModelError>`
- **Wire**: `POST /asset-models`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssetModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModels.CreateAssetModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModels.CreateAssetModelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssetModelsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetModelsRequest` | `assetModelsRequestSchema` | `src/models/asset-models-request.ts` |
| `CreateAssetModelResponse` | `createAssetModelResponseSchema` | `src/models/create-asset-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAssetModel

- **Signature**: `deleteAssetModel(request: AssetModels.DeleteAssetModelRequest, options?: RequestOptions): ApiPromise<DeleteAssetModelResponse, AssetModels.DeleteAssetModelError>`
- **Wire**: `DELETE /asset-models/{assetModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAssetModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModels.DeleteAssetModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"preconditionFailedException"` [412] `PreconditionFailedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModels.DeleteAssetModelRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetModelId` | `path` | — | `string` | yes |
| `clientToken` | `query` | — | `string` | no |
| `ifMatch` | `header` | `If-Match` | `string` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |
| `matchForVersionType` | `header` | `Match-For-Version-Type` | `MatchForVersionType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchForVersionType` | `matchForVersionTypeSchema` | `src/models/match-for-version-type.ts` |
| `DeleteAssetModelResponse` | `deleteAssetModelResponseSchema` | `src/models/delete-asset-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `PreconditionFailedException` | `preconditionFailedExceptionSchema` | `src/models/precondition-failed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAssetModel

- **Signature**: `describeAssetModel(request: AssetModels.DescribeAssetModelRequest, options?: RequestOptions): ApiPromise<DescribeAssetModelResponse, AssetModels.DescribeAssetModelError>`
- **Wire**: `GET /asset-models/{assetModelId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAssetModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModels.DescribeAssetModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModels.DescribeAssetModelRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `excludeProperties` | `query` | `boolean` | no |
| `assetModelVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAssetModelResponse` | `describeAssetModelResponseSchema` | `src/models/describe-asset-model-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetModelProperties

- **Signature**: `listAssetModelProperties(request: AssetModels.ListAssetModelPropertiesRequest, options?: RequestOptions): ApiPromise<ListAssetModelPropertiesResponse, AssetModels.ListAssetModelPropertiesError>`
- **Wire**: `GET /asset-models/{assetModelId}/properties`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetModelPropertiesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModels.ListAssetModelPropertiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModels.ListAssetModelPropertiesRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `filter` | `query` | `Filter` | no |
| `assetModelVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Filter` | `filterSchema` | `src/models/filter.ts` |
| `ListAssetModelPropertiesResponse` | `listAssetModelPropertiesResponseSchema` | `src/models/list-asset-model-properties-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetModels

- **Signature**: `listAssetModels(request?: AssetModels.ListAssetModelsRequest, options?: RequestOptions): ApiPromise<ListAssetModelsResponse, AssetModels.ListAssetModelsError>`
- **Wire**: `GET /asset-models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetModelsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModels.ListAssetModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModels.ListAssetModelsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelTypes` | `query` | `AssetModelTypeListAssetModels[]` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `assetModelVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetModelTypeListAssetModels` | `assetModelTypeListAssetModelsSchema` | `src/models/asset-model-type-list-asset-models.ts` |
| `ListAssetModelsResponse` | `listAssetModelsResponseSchema` | `src/models/list-asset-models-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listInterfaceRelationships

- **Signature**: `listInterfaceRelationships(request: AssetModels.ListInterfaceRelationshipsRequest, options?: RequestOptions): ApiPromise<ListInterfaceRelationshipsResponse, AssetModels.ListInterfaceRelationshipsError>`
- **Wire**: `GET /interface/{interfaceAssetModelId}/asset-models`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInterfaceRelationshipsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModels.ListInterfaceRelationshipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModels.ListInterfaceRelationshipsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `interfaceAssetModelId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInterfaceRelationshipsResponse` | `listInterfaceRelationshipsResponseSchema` | `src/models/list-interface-relationships-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAssetModel

- **Signature**: `updateAssetModel(request: AssetModels.UpdateAssetModelRequest, options?: RequestOptions): ApiPromise<UpdateAssetModelResponse, AssetModels.UpdateAssetModelError>`
- **Wire**: `PUT /asset-models/{assetModelId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssetModelResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModels.UpdateAssetModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"preconditionFailedException"` [412] `PreconditionFailedException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModels.UpdateAssetModelRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `assetModelId` | `path` | — | `string` | yes |
| `ifMatch` | `header` | `If-Match` | `string` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |
| `matchForVersionType` | `header` | `Match-For-Version-Type` | `MatchForVersionType` | no |
| `body` | `body` | — | `AssetModelsRequestUpdateAssetModel` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MatchForVersionType` | `matchForVersionTypeSchema` | `src/models/match-for-version-type.ts` |
| `AssetModelsRequestUpdateAssetModel` | `assetModelsRequestUpdateAssetModelSchema` | `src/models/asset-models-request-update-asset-model.ts` |
| `UpdateAssetModelResponse` | `updateAssetModelResponseSchema` | `src/models/update-asset-model-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `PreconditionFailedException` | `preconditionFailedExceptionSchema` | `src/models/precondition-failed-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

