<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tasks — operations

Accessor: `client.tasks` · Source: `src/resources/tasks.ts` · 5 operations · Request and error types: namespace `Tasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTask

- **Signature**: `createTask(request: Tasks.CreateTaskRequest, options?: RequestOptions): ApiPromise<CreateTaskResponse, Tasks.CreateTaskError>`
- **Wire**: `POST /workspaces/{workspaceName}/tasks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTaskResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Tasks.CreateTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.CreateTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesTasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesTasksRequest` | `workspacesTasksRequestSchema` | `src/models/workspaces-tasks-request.ts` |
| `CreateTaskResponse` | `createTaskResponseSchema` | `src/models/create-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteTask

- **Signature**: `deleteTask(request: Tasks.DeleteTaskRequest, options?: RequestOptions): ApiPromise<DeleteTaskResponse, Tasks.DeleteTaskError>`
- **Wire**: `DELETE /workspaces/{workspaceName}/tasks/{taskName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteTaskResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Tasks.DeleteTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.DeleteTaskRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `taskName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteTaskResponse` | `deleteTaskResponseSchema` | `src/models/delete-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeTask

- **Signature**: `describeTask(request: Tasks.DescribeTaskRequest, options?: RequestOptions): ApiPromise<DescribeTaskResponse, Tasks.DescribeTaskError>`
- **Wire**: `GET /workspaces/{workspaceName}/tasks/{taskName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeTaskResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Tasks.DescribeTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.DescribeTaskRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `taskName` | `path` | `string` | yes |
| `version` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeTaskResponse` | `describeTaskResponseSchema` | `src/models/describe-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listTasks

- **Signature**: `listTasks(request: Tasks.ListTasksRequest, options?: RequestOptions): ApiPromise<ListTasksResponse, Tasks.ListTasksError>`
- **Wire**: `GET /workspaces/{workspaceName}/tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTasksResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Tasks.ListTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.ListTasksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTasksResponse` | `listTasksResponseSchema` | `src/models/list-tasks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateTask

- **Signature**: `updateTask(request: Tasks.UpdateTaskRequest, options?: RequestOptions): ApiPromise<UpdateTaskResponse, Tasks.UpdateTaskError>`
- **Wire**: `PUT /workspaces/{workspaceName}/tasks/{taskName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateTaskResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Tasks.UpdateTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.UpdateTaskRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `workspaceName` | `path` | `string` | yes |
| `taskName` | `path` | `string` | yes |
| `body` | `body` | `WorkspacesTasksRequestUpdateTask` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkspacesTasksRequestUpdateTask` | `workspacesTasksRequestUpdateTaskSchema` | `src/models/workspaces-tasks-request-update-task.ts` |
| `UpdateTaskResponse` | `updateTaskResponseSchema` | `src/models/update-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

