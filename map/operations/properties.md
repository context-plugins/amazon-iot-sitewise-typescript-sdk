<!-- Generated file — do not edit; regenerated with the SDK. -->

# Properties — operations

Accessor: `client.properties` · Source: `src/resources/properties.ts` · 12 operations · Request and error types: namespace `Properties`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetAssetPropertyAggregates

- **Signature**: `batchGetAssetPropertyAggregates(request?: Properties.BatchGetAssetPropertyAggregatesRequest, options?: RequestOptions): ApiPromise<BatchGetAssetPropertyAggregatesResponse, Properties.BatchGetAssetPropertyAggregatesError>`
- **Wire**: `POST /properties/batch/aggregates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetAssetPropertyAggregatesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.BatchGetAssetPropertyAggregatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.BatchGetAssetPropertyAggregatesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PropertiesBatchAggregatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PropertiesBatchAggregatesRequest` | `propertiesBatchAggregatesRequestSchema` | `src/models/properties-batch-aggregates-request.ts` |
| `BatchGetAssetPropertyAggregatesResponse` | `batchGetAssetPropertyAggregatesResponseSchema` | `src/models/batch-get-asset-property-aggregates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchGetAssetPropertyValue

- **Signature**: `batchGetAssetPropertyValue(request?: Properties.BatchGetAssetPropertyValueRequest, options?: RequestOptions): ApiPromise<BatchGetAssetPropertyValueResponse, Properties.BatchGetAssetPropertyValueError>`
- **Wire**: `POST /properties/batch/latest`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetAssetPropertyValueResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.BatchGetAssetPropertyValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.BatchGetAssetPropertyValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PropertiesBatchLatestRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PropertiesBatchLatestRequest` | `propertiesBatchLatestRequestSchema` | `src/models/properties-batch-latest-request.ts` |
| `BatchGetAssetPropertyValueResponse` | `batchGetAssetPropertyValueResponseSchema` | `src/models/batch-get-asset-property-value-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchGetAssetPropertyValueHistory

- **Signature**: `batchGetAssetPropertyValueHistory(request?: Properties.BatchGetAssetPropertyValueHistoryRequest, options?: RequestOptions): ApiPromise<BatchGetAssetPropertyValueHistoryResponse, Properties.BatchGetAssetPropertyValueHistoryError>`
- **Wire**: `POST /properties/batch/history`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetAssetPropertyValueHistoryResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.BatchGetAssetPropertyValueHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.BatchGetAssetPropertyValueHistoryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PropertiesBatchHistoryRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PropertiesBatchHistoryRequest` | `propertiesBatchHistoryRequestSchema` | `src/models/properties-batch-history-request.ts` |
| `BatchGetAssetPropertyValueHistoryResponse` | `batchGetAssetPropertyValueHistoryResponseSchema` | `src/models/batch-get-asset-property-value-history-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchPutAssetPropertyValue

- **Signature**: `batchPutAssetPropertyValue(request?: Properties.BatchPutAssetPropertyValueRequest, options?: RequestOptions): ApiPromise<BatchPutAssetPropertyValueResponse, Properties.BatchPutAssetPropertyValueError>`
- **Wire**: `POST /properties`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutAssetPropertyValueResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.BatchPutAssetPropertyValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.BatchPutAssetPropertyValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PropertiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PropertiesRequest` | `propertiesRequestSchema` | `src/models/properties-request.ts` |
| `BatchPutAssetPropertyValueResponse` | `batchPutAssetPropertyValueResponseSchema` | `src/models/batch-put-asset-property-value-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAssetProperty2

- **Signature**: `describeAssetProperty2(request: Properties.DescribeAssetProperty2Request, options?: RequestOptions): ApiPromise<DescribeAssetPropertyResponse, Properties.DescribeAssetProperty2Error>`
- **Wire**: `GET /assets/{assetId}/properties/{propertyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAssetPropertyResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.DescribeAssetProperty2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.DescribeAssetProperty2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `propertyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAssetPropertyResponse` | `describeAssetPropertyResponseSchema` | `src/models/describe-asset-property-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAssetPropertyAggregates

- **Signature**: `getAssetPropertyAggregates(request: Properties.GetAssetPropertyAggregatesRequest, options?: RequestOptions): ApiPromise<GetAssetPropertyAggregatesResponse, Properties.GetAssetPropertyAggregatesError>`
- **Wire**: `GET /properties/aggregates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssetPropertyAggregatesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.GetAssetPropertyAggregatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.GetAssetPropertyAggregatesRequest` (11):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `aggregateTypes` | `query` | `AggregateType[]` | yes |
| `resolution` | `query` | `string` | yes |
| `startDate` | `query` | `Date` (date-time) | yes |
| `endDate` | `query` | `Date` (date-time) | yes |
| `assetId` | `query` | `string` | no |
| `propertyId` | `query` | `string` | no |
| `propertyAlias` | `query` | `string` | no |
| `qualities` | `query` | `QualityVariantCccbdl[]` | no |
| `timeOrdering` | `query` | `TimeOrderingVariantVepcou` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AggregateType` | `aggregateTypeSchema` | `src/models/aggregate-type.ts` |
| `QualityVariantCccbdl` | `qualityVariantCccbdlSchema` | `src/models/quality-variant-cccbdl.ts` |
| `TimeOrderingVariantVepcou` | `timeOrderingVariantVepcouSchema` | `src/models/time-ordering-variant-vepcou.ts` |
| `GetAssetPropertyAggregatesResponse` | `getAssetPropertyAggregatesResponseSchema` | `src/models/get-asset-property-aggregates-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAssetPropertyValue

- **Signature**: `getAssetPropertyValue(request?: Properties.GetAssetPropertyValueRequest, options?: RequestOptions): ApiPromise<GetAssetPropertyValueResponse, Properties.GetAssetPropertyValueError>`
- **Wire**: `GET /properties/latest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssetPropertyValueResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.GetAssetPropertyValueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.GetAssetPropertyValueRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `query` | `string` | no |
| `propertyId` | `query` | `string` | no |
| `propertyAlias` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAssetPropertyValueResponse` | `getAssetPropertyValueResponseSchema` | `src/models/get-asset-property-value-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getAssetPropertyValueHistory

- **Signature**: `getAssetPropertyValueHistory(request?: Properties.GetAssetPropertyValueHistoryRequest, options?: RequestOptions): ApiPromise<GetAssetPropertyValueHistoryResponse, Properties.GetAssetPropertyValueHistoryError>`
- **Wire**: `GET /properties/history`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAssetPropertyValueHistoryResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.GetAssetPropertyValueHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.GetAssetPropertyValueHistoryRequest` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `query` | `string` | no |
| `propertyId` | `query` | `string` | no |
| `propertyAlias` | `query` | `string` | no |
| `startDate` | `query` | `Date` (date-time) | no |
| `endDate` | `query` | `Date` (date-time) | no |
| `qualities` | `query` | `QualityVariantCccbdl[]` | no |
| `timeOrdering` | `query` | `TimeOrderingVariantVepcou` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QualityVariantCccbdl` | `qualityVariantCccbdlSchema` | `src/models/quality-variant-cccbdl.ts` |
| `TimeOrderingVariantVepcou` | `timeOrderingVariantVepcouSchema` | `src/models/time-ordering-variant-vepcou.ts` |
| `GetAssetPropertyValueHistoryResponse` | `getAssetPropertyValueHistoryResponseSchema` | `src/models/get-asset-property-value-history-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getInterpolatedAssetPropertyValues

- **Signature**: `getInterpolatedAssetPropertyValues(request: Properties.GetInterpolatedAssetPropertyValuesRequest, options?: RequestOptions): ApiPromise<GetInterpolatedAssetPropertyValuesResponse, Properties.GetInterpolatedAssetPropertyValuesError>`
- **Wire**: `GET /properties/interpolated`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetInterpolatedAssetPropertyValuesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.GetInterpolatedAssetPropertyValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.GetInterpolatedAssetPropertyValuesRequest` (13):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `startTimeInSeconds` | `query` | `number` | yes |
| `endTimeInSeconds` | `query` | `number` | yes |
| `quality` | `query` | `QualityVariantCccbdl` | yes |
| `intervalInSeconds` | `query` | `number` | yes |
| `type` | `query` | `string` | yes |
| `assetId` | `query` | `string` | no |
| `propertyId` | `query` | `string` | no |
| `propertyAlias` | `query` | `string` | no |
| `startTimeOffsetInNanos` | `query` | `number` | no |
| `endTimeOffsetInNanos` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `intervalWindowInSeconds` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QualityVariantCccbdl` | `qualityVariantCccbdlSchema` | `src/models/quality-variant-cccbdl.ts` |
| `GetInterpolatedAssetPropertyValuesResponse` | `getInterpolatedAssetPropertyValuesResponseSchema` | `src/models/get-interpolated-asset-property-values-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetModelProperties2

- **Signature**: `listAssetModelProperties2(request: Properties.ListAssetModelProperties2Request, options?: RequestOptions): ApiPromise<ListAssetModelPropertiesResponse, Properties.ListAssetModelProperties2Error>`
- **Wire**: `GET /asset-models/{assetModelId}/properties`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetModelPropertiesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.ListAssetModelProperties2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.ListAssetModelProperties2Request` (5):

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

### listAssetProperties2

- **Signature**: `listAssetProperties2(request: Properties.ListAssetProperties2Request, options?: RequestOptions): ApiPromise<ListAssetPropertiesResponse, Properties.ListAssetProperties2Error>`
- **Wire**: `GET /assets/{assetId}/properties`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetPropertiesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.ListAssetProperties2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.ListAssetProperties2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `filter` | `query` | `Filter` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Filter` | `filterSchema` | `src/models/filter.ts` |
| `ListAssetPropertiesResponse` | `listAssetPropertiesResponseSchema` | `src/models/list-asset-properties-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAssetProperty2

- **Signature**: `updateAssetProperty2(request: Properties.UpdateAssetProperty2Request, options?: RequestOptions): ApiPromise<string, Properties.UpdateAssetProperty2Error>`
- **Wire**: `PUT /assets/{assetId}/properties/{propertyId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Properties.UpdateAssetProperty2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Properties.UpdateAssetProperty2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `propertyId` | `path` | `string` | yes |
| `body` | `body` | `AssetsPropertiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetsPropertiesRequest` | `assetsPropertiesRequestSchema` | `src/models/assets-properties-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

