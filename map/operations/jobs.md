<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 3 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBulkImportJob

- **Signature**: `createBulkImportJob(request?: Jobs.CreateBulkImportJobRequest, options?: RequestOptions): ApiPromise<CreateBulkImportJobResponse, Jobs.CreateBulkImportJobError>`
- **Wire**: `POST /jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBulkImportJobResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Jobs.CreateBulkImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.CreateBulkImportJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `JobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobsRequest` | `jobsRequestSchema` | `src/models/jobs-request.ts` |
| `CreateBulkImportJobResponse` | `createBulkImportJobResponseSchema` | `src/models/create-bulk-import-job-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeBulkImportJob

- **Signature**: `describeBulkImportJob(request: Jobs.DescribeBulkImportJobRequest, options?: RequestOptions): ApiPromise<DescribeBulkImportJobResponse, Jobs.DescribeBulkImportJobError>`
- **Wire**: `GET /jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeBulkImportJobResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Jobs.DescribeBulkImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DescribeBulkImportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobId` | `path` | `string` | yes |
| `workspaceName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeBulkImportJobResponse` | `describeBulkImportJobResponseSchema` | `src/models/describe-bulk-import-job-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listBulkImportJobs

- **Signature**: `listBulkImportJobs(request?: Jobs.ListBulkImportJobsRequest, options?: RequestOptions): ApiPromise<ListBulkImportJobsResponse, Jobs.ListBulkImportJobsError>`
- **Wire**: `GET /jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBulkImportJobsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Jobs.ListBulkImportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListBulkImportJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `filter` | `query` | `FilterAwsIoTSiteWiseJobsApi` | no |
| `workspaceName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FilterAwsIoTSiteWiseJobsApi` | `filterAwsIoTSiteWiseJobsApiSchema` | `src/models/filter-aws-io-tsite-wise-jobs-api.ts` |
| `ListBulkImportJobsResponse` | `listBulkImportJobsResponseSchema` | `src/models/list-bulk-import-jobs-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

