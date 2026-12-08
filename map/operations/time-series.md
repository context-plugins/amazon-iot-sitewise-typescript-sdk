<!-- Generated file — do not edit; regenerated with the SDK. -->

# TimeSeries — operations

Accessor: `client.timeSeries` · Source: `src/resources/time-series.ts` · 5 operations · Request and error types: namespace `TimeSeries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateTimeSeriesToAssetProperty

- **Signature**: `associateTimeSeriesToAssetProperty(request: TimeSeries.AssociateTimeSeriesToAssetPropertyRequest, options?: RequestOptions): ApiPromise<string, TimeSeries.AssociateTimeSeriesToAssetPropertyError>`
- **Wire**: `POST /timeseries/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `TimeSeries.AssociateTimeSeriesToAssetPropertyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeries.AssociateTimeSeriesToAssetPropertyRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `alias` | `query` | `string` | yes |
| `assetId` | `query` | `string` | yes |
| `propertyId` | `query` | `string` | yes |
| `body` | `body` | `TimeseriesAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeseriesAssociateRequest` | `timeseriesAssociateRequestSchema` | `src/models/timeseries-associate-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteTimeSeries

- **Signature**: `deleteTimeSeries(request?: TimeSeries.DeleteTimeSeriesRequest, options?: RequestOptions): ApiPromise<string, TimeSeries.DeleteTimeSeriesError>`
- **Wire**: `POST /timeseries/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `TimeSeries.DeleteTimeSeriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeries.DeleteTimeSeriesRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `alias` | `query` | `string` | no |
| `assetId` | `query` | `string` | no |
| `propertyId` | `query` | `string` | no |
| `workspaceName` | `query` | `string` | no |
| `body` | `body` | `TimeseriesDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeseriesDeleteRequest` | `timeseriesDeleteRequestSchema` | `src/models/timeseries-delete-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeTimeSeries

- **Signature**: `describeTimeSeries(request?: TimeSeries.DescribeTimeSeriesRequest, options?: RequestOptions): ApiPromise<DescribeTimeSeriesResponse, TimeSeries.DescribeTimeSeriesError>`
- **Wire**: `GET /timeseries/describe`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeTimeSeriesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `TimeSeries.DescribeTimeSeriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeries.DescribeTimeSeriesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `alias` | `query` | `string` | no |
| `assetId` | `query` | `string` | no |
| `propertyId` | `query` | `string` | no |
| `workspaceName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeTimeSeriesResponse` | `describeTimeSeriesResponseSchema` | `src/models/describe-time-series-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateTimeSeriesFromAssetProperty

- **Signature**: `disassociateTimeSeriesFromAssetProperty(request: TimeSeries.DisassociateTimeSeriesFromAssetPropertyRequest, options?: RequestOptions): ApiPromise<string, TimeSeries.DisassociateTimeSeriesFromAssetPropertyError>`
- **Wire**: `POST /timeseries/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `TimeSeries.DisassociateTimeSeriesFromAssetPropertyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeries.DisassociateTimeSeriesFromAssetPropertyRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `alias` | `query` | `string` | yes |
| `assetId` | `query` | `string` | yes |
| `propertyId` | `query` | `string` | yes |
| `body` | `body` | `TimeseriesDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeseriesDisassociateRequest` | `timeseriesDisassociateRequestSchema` | `src/models/timeseries-disassociate-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTimeSeries

- **Signature**: `listTimeSeries(request?: TimeSeries.ListTimeSeriesRequest, options?: RequestOptions): ApiPromise<ListTimeSeriesResponse, TimeSeries.ListTimeSeriesError>`
- **Wire**: `GET /timeseries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTimeSeriesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `TimeSeries.ListTimeSeriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TimeSeries.ListTimeSeriesRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `assetId` | `query` | `string` | no |
| `aliasPrefix` | `query` | `string` | no |
| `timeSeriesType` | `query` | `TimeSeriesType` | no |
| `workspaceName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeSeriesType` | `timeSeriesTypeSchema` | `src/models/time-series-type.ts` |
| `ListTimeSeriesResponse` | `listTimeSeriesResponseSchema` | `src/models/list-time-series-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

