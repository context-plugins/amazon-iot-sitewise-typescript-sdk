<!-- Generated file — do not edit; regenerated with the SDK. -->

# Datasets — operations

Accessor: `client.datasets` · Source: `src/resources/datasets.ts` · 5 operations · Request and error types: namespace `Datasets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataset

- **Signature**: `createDataset(request?: Datasets.CreateDatasetRequest, options?: RequestOptions): ApiPromise<CreateDatasetResponse, Datasets.CreateDatasetError>`
- **Wire**: `POST /datasets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDatasetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Datasets.CreateDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.CreateDatasetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DatasetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsRequest` | `datasetsRequestSchema` | `src/models/datasets-request.ts` |
| `CreateDatasetResponse` | `createDatasetResponseSchema` | `src/models/create-dataset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteDataset

- **Signature**: `deleteDataset(request: Datasets.DeleteDatasetRequest, options?: RequestOptions): ApiPromise<DeleteDatasetResponse, Datasets.DeleteDatasetError>`
- **Wire**: `DELETE /datasets/{datasetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDatasetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Datasets.DeleteDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.DeleteDatasetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `workspaceName` | `query` | `string` | no |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDatasetResponse` | `deleteDatasetResponseSchema` | `src/models/delete-dataset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeDataset

- **Signature**: `describeDataset(request: Datasets.DescribeDatasetRequest, options?: RequestOptions): ApiPromise<DescribeDatasetResponse, Datasets.DescribeDatasetError>`
- **Wire**: `GET /datasets/{datasetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDatasetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Datasets.DescribeDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.DescribeDatasetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `workspaceName` | `query` | `string` | no |
| `datasetVersion` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDatasetResponse` | `describeDatasetResponseSchema` | `src/models/describe-dataset-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDatasets

- **Signature**: `listDatasets(request: Datasets.ListDatasetsRequest, options?: RequestOptions): ApiPromise<ListDatasetsResponse, Datasets.ListDatasetsError>`
- **Wire**: `GET /datasets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Datasets.ListDatasetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.ListDatasetsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sourceType` | `query` | `SourceTypeListDatasets` | yes |
| `workspaceName` | `query` | `string` | no |
| `datasetType` | `query` | `DatasetTypeListDatasets` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SourceTypeListDatasets` | `sourceTypeListDatasetsSchema` | `src/models/source-type-list-datasets.ts` |
| `DatasetTypeListDatasets` | `datasetTypeListDatasetsSchema` | `src/models/dataset-type-list-datasets.ts` |
| `ListDatasetsResponse` | `listDatasetsResponseSchema` | `src/models/list-datasets-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDataset

- **Signature**: `updateDataset(request: Datasets.UpdateDatasetRequest, options?: RequestOptions): ApiPromise<UpdateDatasetResponse, Datasets.UpdateDatasetError>`
- **Wire**: `PUT /datasets/{datasetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDatasetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Datasets.UpdateDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datasets.UpdateDatasetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsRequestUpdateDataset` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsRequestUpdateDataset` | `datasetsRequestUpdateDatasetSchema` | `src/models/datasets-request-update-dataset.ts` |
| `UpdateDatasetResponse` | `updateDatasetResponseSchema` | `src/models/update-dataset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

