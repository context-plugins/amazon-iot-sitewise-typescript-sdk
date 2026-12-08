<!-- Generated file — do not edit; regenerated with the SDK. -->

# Logging — operations

Accessor: `client.logging` · Source: `src/resources/logging.ts` · 2 operations · Request and error types: namespace `Logging`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeLoggingOptions

- **Signature**: `describeLoggingOptions(request?: Logging.DescribeLoggingOptionsRequest, options?: RequestOptions): ApiPromise<DescribeLoggingOptionsResponse, Logging.DescribeLoggingOptionsError>`
- **Wire**: `GET /logging`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeLoggingOptionsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Logging.DescribeLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logging.DescribeLoggingOptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeLoggingOptionsResponse` | `describeLoggingOptionsResponseSchema` | `src/models/describe-logging-options-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putLoggingOptions

- **Signature**: `putLoggingOptions(request?: Logging.PutLoggingOptionsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Logging.PutLoggingOptionsError>`
- **Wire**: `PUT /logging`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Logging.PutLoggingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logging.PutLoggingOptionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LoggingRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LoggingRequest` | `loggingRequestSchema` | `src/models/logging-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

