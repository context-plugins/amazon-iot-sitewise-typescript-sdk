<!-- Generated file — do not edit; regenerated with the SDK. -->

# Actions — operations

Accessor: `client.actions` · Source: `src/resources/actions.ts` · 3 operations · Request and error types: namespace `Actions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeAction

- **Signature**: `describeAction(request: Actions.DescribeActionRequest, options?: RequestOptions): ApiPromise<DescribeActionResponse, Actions.DescribeActionError>`
- **Wire**: `GET /actions/{actionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeActionResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Actions.DescribeActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actions.DescribeActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `actionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeActionResponse` | `describeActionResponseSchema` | `src/models/describe-action-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### executeAction

- **Signature**: `executeAction(request?: Actions.ExecuteActionRequest, options?: RequestOptions): ApiPromise<ExecuteActionResponse, Actions.ExecuteActionError>`
- **Wire**: `POST /actions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ExecuteActionResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Actions.ExecuteActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actions.ExecuteActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ActionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionsRequest` | `actionsRequestSchema` | `src/models/actions-request.ts` |
| `ExecuteActionResponse` | `executeActionResponseSchema` | `src/models/execute-action-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listActions

- **Signature**: `listActions(request: Actions.ListActionsRequest, options?: RequestOptions): ApiPromise<ListActionsResponse, Actions.ListActionsError>`
- **Wire**: `GET /actions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListActionsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Actions.ListActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actions.ListActionsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `targetResourceType` | `query` | `TargetResourceType` | yes |
| `targetResourceId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `resolveToResourceType` | `query` | `ResolveToResourceType` | no |
| `resolveToResourceId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TargetResourceType` | `targetResourceTypeSchema` | `src/models/target-resource-type.ts` |
| `ResolveToResourceType` | `resolveToResourceTypeSchema` | `src/models/resolve-to-resource-type.ts` |
| `ListActionsResponse` | `listActionsResponseSchema` | `src/models/list-actions-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

