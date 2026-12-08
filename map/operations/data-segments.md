<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataSegments — operations

Accessor: `client.dataSegments` · Source: `src/resources/data-segments.ts` · 4 operations · Request and error types: namespace `DataSegments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchAssociateDataSegmentsToDataset

- **Signature**: `batchAssociateDataSegmentsToDataset(request: DataSegments.BatchAssociateDataSegmentsToDatasetRequest, options?: RequestOptions): ApiPromise<BatchAssociateDataSegmentsToDatasetResponse, DataSegments.BatchAssociateDataSegmentsToDatasetError>`
- **Wire**: `POST /datasets/{datasetId}/data-segments/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchAssociateDataSegmentsToDatasetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `DataSegments.BatchAssociateDataSegmentsToDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSegments.BatchAssociateDataSegmentsToDatasetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsDataSegmentsAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsDataSegmentsAssociateRequest` | `datasetsDataSegmentsAssociateRequestSchema` | `src/models/datasets-data-segments-associate-request.ts` |
| `BatchAssociateDataSegmentsToDatasetResponse` | `batchAssociateDataSegmentsToDatasetResponseSchema` | `src/models/batch-associate-data-segments-to-dataset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchDeleteDatasetDataSegments

- **Signature**: `batchDeleteDatasetDataSegments(request: DataSegments.BatchDeleteDatasetDataSegmentsRequest, options?: RequestOptions): ApiPromise<BatchDeleteDatasetDataSegmentsResponse, DataSegments.BatchDeleteDatasetDataSegmentsError>`
- **Wire**: `POST /datasets/{datasetId}/data-segments/batch-delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteDatasetDataSegmentsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `DataSegments.BatchDeleteDatasetDataSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSegments.BatchDeleteDatasetDataSegmentsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsDataSegmentsBatchDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsDataSegmentsBatchDeleteRequest` | `datasetsDataSegmentsBatchDeleteRequestSchema` | `src/models/datasets-data-segments-batch-delete-request.ts` |
| `BatchDeleteDatasetDataSegmentsResponse` | `batchDeleteDatasetDataSegmentsResponseSchema` | `src/models/batch-delete-dataset-data-segments-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchDisassociateDataSegmentsFromDataset

- **Signature**: `batchDisassociateDataSegmentsFromDataset(request: DataSegments.BatchDisassociateDataSegmentsFromDatasetRequest, options?: RequestOptions): ApiPromise<BatchDisassociateDataSegmentsFromDatasetResponse, DataSegments.BatchDisassociateDataSegmentsFromDatasetError>`
- **Wire**: `POST /datasets/{datasetId}/data-segments/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDisassociateDataSegmentsFromDatasetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `DataSegments.BatchDisassociateDataSegmentsFromDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSegments.BatchDisassociateDataSegmentsFromDatasetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DatasetsDataSegmentsDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatasetsDataSegmentsDisassociateRequest` | `datasetsDataSegmentsDisassociateRequestSchema` | `src/models/datasets-data-segments-disassociate-request.ts` |
| `BatchDisassociateDataSegmentsFromDatasetResponse` | `batchDisassociateDataSegmentsFromDatasetResponseSchema` | `src/models/batch-disassociate-data-segments-from-dataset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDatasetDataSegments

- **Signature**: `listDatasetDataSegments(request: DataSegments.ListDatasetDataSegmentsRequest, options?: RequestOptions): ApiPromise<ListDatasetDataSegmentsResponse, DataSegments.ListDatasetDataSegmentsError>`
- **Wire**: `GET /datasets/{datasetId}/data-segments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetDataSegmentsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `DataSegments.ListDatasetDataSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataSegments.ListDatasetDataSegmentsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datasetId` | `path` | `string` | yes |
| `workspaceName` | `query` | `string` | yes |
| `datasetVersion` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDatasetDataSegmentsResponse` | `listDatasetDataSegmentsResponseSchema` | `src/models/list-dataset-data-segments-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

