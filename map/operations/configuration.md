<!-- Generated file — do not edit; regenerated with the SDK. -->

# Configuration — operations

Accessor: `client.configuration` · Source: `src/resources/configuration.ts` · 4 operations · Request and error types: namespace `Configuration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeDefaultEncryptionConfiguration

- **Signature**: `describeDefaultEncryptionConfiguration(options?: RequestOptions): ApiPromise<DescribeDefaultEncryptionConfigurationResponse, Configuration.DescribeDefaultEncryptionConfigurationError>`
- **Wire**: `GET /configuration/account/encryption`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeDefaultEncryptionConfigurationResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Configuration.DescribeDefaultEncryptionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDefaultEncryptionConfigurationResponse` | `describeDefaultEncryptionConfigurationResponseSchema` | `src/models/describe-default-encryption-configuration-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeStorageConfiguration

- **Signature**: `describeStorageConfiguration(options?: RequestOptions): ApiPromise<DescribeStorageConfigurationResponse, Configuration.DescribeStorageConfigurationError>`
- **Wire**: `GET /configuration/account/storage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeStorageConfigurationResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Configuration.DescribeStorageConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeStorageConfigurationResponse` | `describeStorageConfigurationResponseSchema` | `src/models/describe-storage-configuration-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putDefaultEncryptionConfiguration

- **Signature**: `putDefaultEncryptionConfiguration(request?: Configuration.PutDefaultEncryptionConfigurationRequest, options?: RequestOptions): ApiPromise<PutDefaultEncryptionConfigurationResponse, Configuration.PutDefaultEncryptionConfigurationError>`
- **Wire**: `POST /configuration/account/encryption`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutDefaultEncryptionConfigurationResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Configuration.PutDefaultEncryptionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuration.PutDefaultEncryptionConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigurationAccountEncryptionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigurationAccountEncryptionRequest` | `configurationAccountEncryptionRequestSchema` | `src/models/configuration-account-encryption-request.ts` |
| `PutDefaultEncryptionConfigurationResponse` | `putDefaultEncryptionConfigurationResponseSchema` | `src/models/put-default-encryption-configuration-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putStorageConfiguration

- **Signature**: `putStorageConfiguration(request?: Configuration.PutStorageConfigurationRequest, options?: RequestOptions): ApiPromise<PutStorageConfigurationResponse, Configuration.PutStorageConfigurationError>`
- **Wire**: `POST /configuration/account/storage`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutStorageConfigurationResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Configuration.PutStorageConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuration.PutStorageConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigurationAccountStorageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigurationAccountStorageRequest` | `configurationAccountStorageRequestSchema` | `src/models/configuration-account-storage-request.ts` |
| `PutStorageConfigurationResponse` | `putStorageConfigurationResponseSchema` | `src/models/put-storage-configuration-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

