<!-- Generated file — do not edit; regenerated with the SDK. -->

# Queries — operations

Accessor: `client.queries` · Source: `src/resources/queries.ts` · 4 operations · Request and error types: namespace `Queries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeQuery

- **Signature**: `describeQuery(request: Queries.DescribeQueryRequest, options?: RequestOptions): ApiPromise<DescribeQueryResponse, Queries.DescribeQueryError>`
- **Wire**: `GET /workspaces/{workspaceName}/queries/{queryId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeQueryResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Queries.DescribeQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.DescribeQueryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `queryId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeQueryResponse` | `describeQueryResponseSchema` | `src/models/describe-query-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### executeQuery

- **Signature**: `executeQuery(request?: Queries.ExecuteQueryRequest, options?: RequestOptions): ApiPromise<ExecuteQueryResponse, Queries.ExecuteQueryError>`
- **Wire**: `POST /queries/execution`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ExecuteQueryResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Queries.ExecuteQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.ExecuteQueryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `QueriesExecutionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QueriesExecutionRequest` | `queriesExecutionRequestSchema` | `src/models/queries-execution-request.ts` |
| `ExecuteQueryResponse` | `executeQueryResponseSchema` | `src/models/execute-query-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listQueries

- **Signature**: `listQueries(request: Queries.ListQueriesRequest, options?: RequestOptions): ApiPromise<ListQueriesResponse, Queries.ListQueriesError>`
- **Wire**: `GET /workspaces/{workspaceName}/queries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueriesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Queries.ListQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.ListQueriesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `filter` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListQueriesResponse` | `listQueriesResponseSchema` | `src/models/list-queries-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startQuery

- **Signature**: `startQuery(request: Queries.StartQueryRequest, options?: RequestOptions): ApiPromise<StartQueryResponse, Queries.StartQueryError>`
- **Wire**: `POST /workspaces/{workspaceName}/queries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartQueryResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Queries.StartQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Queries.StartQueryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesQueriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesQueriesRequest` | `workspacesQueriesRequestSchema` | `src/models/workspaces-queries-request.ts` |
| `StartQueryResponse` | `startQueryResponseSchema` | `src/models/start-query-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

