<!-- Generated file — do not edit; regenerated with the SDK. -->

# Gateways — operations

Accessor: `client.gateways` · Source: `src/resources/gateways.ts` · 7 operations · Request and error types: namespace `Gateways`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGateway

- **Signature**: `createGateway(request?: Gateways.CreateGatewayRequest, options?: RequestOptions): ApiPromise<CreateGatewayResponse, Gateways.CreateGatewayError>`
- **Wire**: `POST /20200301/gateways`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGatewayResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Gateways.CreateGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceAlreadyExistsException"` [409] `ResourceAlreadyExistsException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.CreateGatewayRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Gateways20200301Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Gateways20200301Request` | `gateways20200301RequestSchema` | `src/models/gateways20200301-request.ts` |
| `CreateGatewayResponse` | `createGatewayResponseSchema` | `src/models/create-gateway-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceAlreadyExistsException` | `resourceAlreadyExistsExceptionSchema` | `src/models/resource-already-exists-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteGateway

- **Signature**: `deleteGateway(request: Gateways.DeleteGatewayRequest, options?: RequestOptions): ApiPromise<string, Gateways.DeleteGatewayError>`
- **Wire**: `DELETE /20200301/gateways/{gatewayId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Gateways.DeleteGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.DeleteGatewayRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeGateway

- **Signature**: `describeGateway(request: Gateways.DescribeGatewayRequest, options?: RequestOptions): ApiPromise<DescribeGatewayResponse, Gateways.DescribeGatewayError>`
- **Wire**: `GET /20200301/gateways/{gatewayId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeGatewayResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Gateways.DescribeGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.DescribeGatewayRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeGatewayResponse` | `describeGatewayResponseSchema` | `src/models/describe-gateway-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeGatewayCapabilityConfiguration

- **Signature**: `describeGatewayCapabilityConfiguration(request: Gateways.DescribeGatewayCapabilityConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeGatewayCapabilityConfigurationResponse, Gateways.DescribeGatewayCapabilityConfigurationError>`
- **Wire**: `GET /20200301/gateways/{gatewayId}/capability/{capabilityNamespace}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeGatewayCapabilityConfigurationResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Gateways.DescribeGatewayCapabilityConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.DescribeGatewayCapabilityConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayId` | `path` | `string` | yes |
| `capabilityNamespace` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeGatewayCapabilityConfigurationResponse` | `describeGatewayCapabilityConfigurationResponseSchema` | `src/models/describe-gateway-capability-configuration-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listGateways

- **Signature**: `listGateways(request?: Gateways.ListGatewaysRequest, options?: RequestOptions): ApiPromise<ListGatewaysResponse, Gateways.ListGatewaysError>`
- **Wire**: `GET /20200301/gateways`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGatewaysResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Gateways.ListGatewaysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.ListGatewaysRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGatewaysResponse` | `listGatewaysResponseSchema` | `src/models/list-gateways-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateGateway

- **Signature**: `updateGateway(request: Gateways.UpdateGatewayRequest, options?: RequestOptions): ApiPromise<string, Gateways.UpdateGatewayError>`
- **Wire**: `PUT /20200301/gateways/{gatewayId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Gateways.UpdateGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.UpdateGatewayRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayId` | `path` | `string` | yes |
| `body` | `body` | `Gateways20200301RequestUpdateGateway` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Gateways20200301RequestUpdateGateway` | `gateways20200301RequestUpdateGatewaySchema` | `src/models/gateways20200301-request-update-gateway.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateGatewayCapabilityConfiguration

- **Signature**: `updateGatewayCapabilityConfiguration(request: Gateways.UpdateGatewayCapabilityConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateGatewayCapabilityConfigurationResponse, Gateways.UpdateGatewayCapabilityConfigurationError>`
- **Wire**: `POST /20200301/gateways/{gatewayId}/capability`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGatewayCapabilityConfigurationResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Gateways.UpdateGatewayCapabilityConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.UpdateGatewayCapabilityConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `gatewayId` | `path` | `string` | yes |
| `body` | `body` | `GatewaysCapability20200301Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GatewaysCapability20200301Request` | `gatewaysCapability20200301RequestSchema` | `src/models/gateways-capability20200301-request.ts` |
| `UpdateGatewayCapabilityConfigurationResponse` | `updateGatewayCapabilityConfigurationResponseSchema` | `src/models/update-gateway-capability-configuration-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

