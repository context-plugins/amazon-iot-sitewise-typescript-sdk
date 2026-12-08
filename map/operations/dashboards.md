<!-- Generated file — do not edit; regenerated with the SDK. -->

# Dashboards — operations

Accessor: `client.dashboards` · Source: `src/resources/dashboards.ts` · 5 operations · Request and error types: namespace `Dashboards`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDashboard

- **Signature**: `createDashboard(request?: Dashboards.CreateDashboardRequest, options?: RequestOptions): ApiPromise<CreateDashboardResponse, Dashboards.CreateDashboardError>`
- **Wire**: `POST /dashboards`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDashboardResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Dashboards.CreateDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.CreateDashboardRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DashboardsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DashboardsRequest` | `dashboardsRequestSchema` | `src/models/dashboards-request.ts` |
| `CreateDashboardResponse` | `createDashboardResponseSchema` | `src/models/create-dashboard-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteDashboard

- **Signature**: `deleteDashboard(request: Dashboards.DeleteDashboardRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Dashboards.DeleteDashboardError>`
- **Wire**: `DELETE /dashboards/{dashboardId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Dashboards.DeleteDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.DeleteDashboardRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `dashboardId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeDashboard

- **Signature**: `describeDashboard(request: Dashboards.DescribeDashboardRequest, options?: RequestOptions): ApiPromise<DescribeDashboardResponse, Dashboards.DescribeDashboardError>`
- **Wire**: `GET /dashboards/{dashboardId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDashboardResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Dashboards.DescribeDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.DescribeDashboardRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `dashboardId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDashboardResponse` | `describeDashboardResponseSchema` | `src/models/describe-dashboard-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDashboards

- **Signature**: `listDashboards(request: Dashboards.ListDashboardsRequest, options?: RequestOptions): ApiPromise<ListDashboardsResponse, Dashboards.ListDashboardsError>`
- **Wire**: `GET /dashboards`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDashboardsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Dashboards.ListDashboardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.ListDashboardsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `projectId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDashboardsResponse` | `listDashboardsResponseSchema` | `src/models/list-dashboards-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDashboard

- **Signature**: `updateDashboard(request: Dashboards.UpdateDashboardRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Dashboards.UpdateDashboardError>`
- **Wire**: `PUT /dashboards/{dashboardId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Dashboards.UpdateDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboards.UpdateDashboardRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `dashboardId` | `path` | `string` | yes |
| `body` | `body` | `DashboardsRequestUpdateDashboard` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DashboardsRequestUpdateDashboard` | `dashboardsRequestUpdateDashboardSchema` | `src/models/dashboards-request-update-dashboard.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

