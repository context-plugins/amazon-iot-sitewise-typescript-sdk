<!-- Generated file — do not edit; regenerated with the SDK. -->

# EnrichmentJobs — operations

Accessor: `client.enrichmentJobs` · Source: `src/resources/enrichment-jobs.ts` · 3 operations · Request and error types: namespace `EnrichmentJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEnrichmentJob

- **Signature**: `createEnrichmentJob(request: EnrichmentJobs.CreateEnrichmentJobRequest, options?: RequestOptions): ApiPromise<CreateEnrichmentJobResponse, EnrichmentJobs.CreateEnrichmentJobError>`
- **Wire**: `POST /workspaces/{workspaceName}/enrichment-jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEnrichmentJobResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `EnrichmentJobs.CreateEnrichmentJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnrichmentJobs.CreateEnrichmentJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesEnrichmentJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesEnrichmentJobsRequest` | `workspacesEnrichmentJobsRequestSchema` | `src/models/workspaces-enrichment-jobs-request.ts` |
| `CreateEnrichmentJobResponse` | `createEnrichmentJobResponseSchema` | `src/models/create-enrichment-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeEnrichmentJob

- **Signature**: `describeEnrichmentJob(request: EnrichmentJobs.DescribeEnrichmentJobRequest, options?: RequestOptions): ApiPromise<DescribeEnrichmentJobResponse, EnrichmentJobs.DescribeEnrichmentJobError>`
- **Wire**: `GET /workspaces/{workspaceName}/enrichment-jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeEnrichmentJobResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `EnrichmentJobs.DescribeEnrichmentJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnrichmentJobs.DescribeEnrichmentJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeEnrichmentJobResponse` | `describeEnrichmentJobResponseSchema` | `src/models/describe-enrichment-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEnrichmentJobs

- **Signature**: `listEnrichmentJobs(request: EnrichmentJobs.ListEnrichmentJobsRequest, options?: RequestOptions): ApiPromise<ListEnrichmentJobsResponse, EnrichmentJobs.ListEnrichmentJobsError>`
- **Wire**: `GET /workspaces/{workspaceName}/enrichment-jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEnrichmentJobsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `EnrichmentJobs.ListEnrichmentJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EnrichmentJobs.ListEnrichmentJobsRequest` (10):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `datasetId` | `query` | `string` | no |
| `propertyAlias` | `query` | `string` | no |
| `timeSeriesId` | `query` | `string` | no |
| `status` | `query` | `StatusListEnrichmentJobs` | no |
| `jobType` | `query` | `JobType` | no |
| `startDate` | `query` | `string` | no |
| `endDate` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListEnrichmentJobs` | `statusListEnrichmentJobsSchema` | `src/models/status-list-enrichment-jobs.ts` |
| `JobType` | `jobTypeSchema` | `src/models/job-type.ts` |
| `ListEnrichmentJobsResponse` | `listEnrichmentJobsResponseSchema` | `src/models/list-enrichment-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

