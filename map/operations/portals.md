<!-- Generated file — do not edit; regenerated with the SDK. -->

# Portals — operations

Accessor: `client.portals` · Source: `src/resources/portals.ts` · 5 operations · Request and error types: namespace `Portals`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPortal

- **Signature**: `createPortal(request?: Portals.CreatePortalRequest, options?: RequestOptions): ApiPromise<CreatePortalResponse, Portals.CreatePortalError>`
- **Wire**: `POST /portals`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePortalResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Portals.CreatePortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portals.CreatePortalRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PortalsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PortalsRequest` | `portalsRequestSchema` | `src/models/portals-request.ts` |
| `CreatePortalResponse` | `createPortalResponseSchema` | `src/models/create-portal-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deletePortal

- **Signature**: `deletePortal(request: Portals.DeletePortalRequest, options?: RequestOptions): ApiPromise<DeletePortalResponse, Portals.DeletePortalError>`
- **Wire**: `DELETE /portals/{portalId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePortalResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Portals.DeletePortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portals.DeletePortalRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `portalId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePortalResponse` | `deletePortalResponseSchema` | `src/models/delete-portal-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describePortal

- **Signature**: `describePortal(request: Portals.DescribePortalRequest, options?: RequestOptions): ApiPromise<DescribePortalResponse, Portals.DescribePortalError>`
- **Wire**: `GET /portals/{portalId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribePortalResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Portals.DescribePortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portals.DescribePortalRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `portalId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribePortalResponse` | `describePortalResponseSchema` | `src/models/describe-portal-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listPortals

- **Signature**: `listPortals(request?: Portals.ListPortalsRequest, options?: RequestOptions): ApiPromise<ListPortalsResponse, Portals.ListPortalsError>`
- **Wire**: `GET /portals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPortalsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Portals.ListPortalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portals.ListPortalsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPortalsResponse` | `listPortalsResponseSchema` | `src/models/list-portals-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updatePortal

- **Signature**: `updatePortal(request: Portals.UpdatePortalRequest, options?: RequestOptions): ApiPromise<UpdatePortalResponse, Portals.UpdatePortalError>`
- **Wire**: `PUT /portals/{portalId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePortalResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Portals.UpdatePortalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Portals.UpdatePortalRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `portalId` | `path` | `string` | yes |
| `body` | `body` | `PortalsRequestUpdatePortal` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PortalsRequestUpdatePortal` | `portalsRequestUpdatePortalSchema` | `src/models/portals-request-update-portal.ts` |
| `UpdatePortalResponse` | `updatePortalResponseSchema` | `src/models/update-portal-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

