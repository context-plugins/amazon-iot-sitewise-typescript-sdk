<!-- Generated file — do not edit; regenerated with the SDK. -->

# DatasetExportJobs — operations

Accessor: `client.datasetExportJobs` · Source: `src/resources/dataset-export-jobs.ts` · 3 operations · Request and error types: namespace `DatasetExportJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDatasetExportJob

- **Signature**: `createDatasetExportJob(request: DatasetExportJobs.CreateDatasetExportJobRequest, options?: RequestOptions): ApiPromise<CreateDatasetExportJobResponse, DatasetExportJobs.CreateDatasetExportJobError>`
- **Wire**: `POST /workspaces/{workspaceName}/dataset-export-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDatasetExportJobResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `DatasetExportJobs.CreateDatasetExportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DatasetExportJobs.CreateDatasetExportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesDatasetExportJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesDatasetExportJobsRequest` | `workspacesDatasetExportJobsRequestSchema` | `src/models/workspaces-dataset-export-jobs-request.ts` |
| `CreateDatasetExportJobResponse` | `createDatasetExportJobResponseSchema` | `src/models/create-dataset-export-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeDatasetExportJob

- **Signature**: `describeDatasetExportJob(request: DatasetExportJobs.DescribeDatasetExportJobRequest, options?: RequestOptions): ApiPromise<DescribeDatasetExportJobResponse, DatasetExportJobs.DescribeDatasetExportJobError>`
- **Wire**: `GET /workspaces/{workspaceName}/dataset-export-jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDatasetExportJobResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `DatasetExportJobs.DescribeDatasetExportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DatasetExportJobs.DescribeDatasetExportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDatasetExportJobResponse` | `describeDatasetExportJobResponseSchema` | `src/models/describe-dataset-export-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDatasetExportJobs

- **Signature**: `listDatasetExportJobs(request: DatasetExportJobs.ListDatasetExportJobsRequest, options?: RequestOptions): ApiPromise<ListDatasetExportJobsResponse, DatasetExportJobs.ListDatasetExportJobsError>`
- **Wire**: `GET /workspaces/{workspaceName}/dataset-export-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatasetExportJobsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `DatasetExportJobs.ListDatasetExportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DatasetExportJobs.ListDatasetExportJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `filter` | `query` | `FilterAwsIoTSiteWiseDatasetExportJobsApi` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FilterAwsIoTSiteWiseDatasetExportJobsApi` | `filterAwsIoTSiteWiseDatasetExportJobsApiSchema` | `src/models/filter-aws-io-tsite-wise-dataset-export-jobs-api.ts` |
| `ListDatasetExportJobsResponse` | `listDatasetExportJobsResponseSchema` | `src/models/list-dataset-export-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

