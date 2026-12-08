<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessPolicies — operations

Accessor: `client.accessPolicies` · Source: `src/resources/access-policies.ts` · 5 operations · Request and error types: namespace `AccessPolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessPolicy

- **Signature**: `createAccessPolicy(request?: AccessPolicies.CreateAccessPolicyRequest, options?: RequestOptions): ApiPromise<CreateAccessPolicyResponse, AccessPolicies.CreateAccessPolicyError>`
- **Wire**: `POST /access-policies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAccessPolicyResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AccessPolicies.CreateAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicies.CreateAccessPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccessPoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessPoliciesRequest` | `accessPoliciesRequestSchema` | `src/models/access-policies-request.ts` |
| `CreateAccessPolicyResponse` | `createAccessPolicyResponseSchema` | `src/models/create-access-policy-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAccessPolicy

- **Signature**: `deleteAccessPolicy(request: AccessPolicies.DeleteAccessPolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AccessPolicies.DeleteAccessPolicyError>`
- **Wire**: `DELETE /access-policies/{accessPolicyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AccessPolicies.DeleteAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicies.DeleteAccessPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accessPolicyId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAccessPolicy

- **Signature**: `describeAccessPolicy(request: AccessPolicies.DescribeAccessPolicyRequest, options?: RequestOptions): ApiPromise<DescribeAccessPolicyResponse, AccessPolicies.DescribeAccessPolicyError>`
- **Wire**: `GET /access-policies/{accessPolicyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAccessPolicyResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AccessPolicies.DescribeAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicies.DescribeAccessPolicyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accessPolicyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAccessPolicyResponse` | `describeAccessPolicyResponseSchema` | `src/models/describe-access-policy-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAccessPolicies

- **Signature**: `listAccessPolicies(request?: AccessPolicies.ListAccessPoliciesRequest, options?: RequestOptions): ApiPromise<ListAccessPoliciesResponse, AccessPolicies.ListAccessPoliciesError>`
- **Wire**: `GET /access-policies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAccessPoliciesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AccessPolicies.ListAccessPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicies.ListAccessPoliciesRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `identityType` | `query` | `IdentityType` | no |
| `identityId` | `query` | `string` | no |
| `resourceType` | `query` | `ResourceType` | no |
| `resourceId` | `query` | `string` | no |
| `iamArn` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdentityType` | `identityTypeSchema` | `src/models/identity-type.ts` |
| `ResourceType` | `resourceTypeSchema` | `src/models/resource-type.ts` |
| `ListAccessPoliciesResponse` | `listAccessPoliciesResponseSchema` | `src/models/list-access-policies-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAccessPolicy

- **Signature**: `updateAccessPolicy(request: AccessPolicies.UpdateAccessPolicyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AccessPolicies.UpdateAccessPolicyError>`
- **Wire**: `PUT /access-policies/{accessPolicyId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AccessPolicies.UpdateAccessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPolicies.UpdateAccessPolicyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accessPolicyId` | `path` | `string` | yes |
| `body` | `body` | `AccessPoliciesRequestUpdateAccessPolicy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessPoliciesRequestUpdateAccessPolicy` | `accessPoliciesRequestUpdateAccessPolicySchema` | `src/models/access-policies-request-update-access-policy.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

