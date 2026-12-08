<!-- Generated file — do not edit; regenerated with the SDK. -->

# Searches — operations

Accessor: `client.searches` · Source: `src/resources/searches.ts` · 3 operations · Request and error types: namespace `Searches`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeSearch

- **Signature**: `describeSearch(request: Searches.DescribeSearchRequest, options?: RequestOptions): ApiPromise<DescribeSearchResponse, Searches.DescribeSearchError>`
- **Wire**: `GET /workspaces/{workspaceName}/searches/{searchId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeSearchResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Searches.DescribeSearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Searches.DescribeSearchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `searchId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSearchResponse` | `describeSearchResponseSchema` | `src/models/describe-search-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listSearches

- **Signature**: `listSearches(request: Searches.ListSearchesRequest, options?: RequestOptions): ApiPromise<ListSearchesResponse, Searches.ListSearchesError>`
- **Wire**: `POST /workspaces/{workspaceName}/searches/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSearchesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Searches.ListSearchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Searches.ListSearchesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesSearchesListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesSearchesListRequest` | `workspacesSearchesListRequestSchema` | `src/models/workspaces-searches-list-request.ts` |
| `ListSearchesResponse` | `listSearchesResponseSchema` | `src/models/list-searches-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### startSearch

- **Signature**: `startSearch(request: Searches.StartSearchRequest, options?: RequestOptions): ApiPromise<StartSearchResponse, Searches.StartSearchError>`
- **Wire**: `POST /workspaces/{workspaceName}/searches`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartSearchResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Searches.StartSearchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Searches.StartSearchRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesSearchesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesSearchesRequest` | `workspacesSearchesRequestSchema` | `src/models/workspaces-searches-request.ts` |
| `StartSearchResponse` | `startSearchResponseSchema` | `src/models/start-search-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

