<!-- Generated file — do not edit; regenerated with the SDK. -->

# AssetModelInterfaceRelationship — operations

Accessor: `client.assetModelInterfaceRelationship` · Source: `src/resources/asset-model-interface-relationship.ts` · 3 operations · Request and error types: namespace `AssetModelInterfaceRelationship`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAssetModelInterfaceRelationship

- **Signature**: `deleteAssetModelInterfaceRelationship(request: AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipRequest, options?: RequestOptions): ApiPromise<DeleteAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError>`
- **Wire**: `DELETE /asset-models/{assetModelId}/interface/{interfaceAssetModelId}/asset-model-interface-relationship`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAssetModelInterfaceRelationshipResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `interfaceAssetModelId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAssetModelInterfaceRelationshipResponse` | `deleteAssetModelInterfaceRelationshipResponseSchema` | `src/models/delete-asset-model-interface-relationship-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAssetModelInterfaceRelationship

- **Signature**: `describeAssetModelInterfaceRelationship(request: AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipRequest, options?: RequestOptions): ApiPromise<DescribeAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError>`
- **Wire**: `GET /asset-models/{assetModelId}/interface/{interfaceAssetModelId}/asset-model-interface-relationship`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAssetModelInterfaceRelationshipResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `interfaceAssetModelId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAssetModelInterfaceRelationshipResponse` | `describeAssetModelInterfaceRelationshipResponseSchema` | `src/models/describe-asset-model-interface-relationship-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putAssetModelInterfaceRelationship

- **Signature**: `putAssetModelInterfaceRelationship(request: AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipRequest, options?: RequestOptions): ApiPromise<PutAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError>`
- **Wire**: `PUT /asset-models/{assetModelId}/interface/{interfaceAssetModelId}/asset-model-interface-relationship`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutAssetModelInterfaceRelationshipResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetModelId` | `path` | `string` | yes |
| `interfaceAssetModelId` | `path` | `string` | yes |
| `body` | `body` | `AssetModelsInterfaceAssetModelInterfaceRelationshipRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetModelsInterfaceAssetModelInterfaceRelationshipRequest` | `assetModelsInterfaceAssetModelInterfaceRelationshipRequestSchema` | `src/models/asset-models-interface-asset-model-interface-relationship-request.ts` |
| `PutAssetModelInterfaceRelationshipResponse` | `putAssetModelInterfaceRelationshipResponseSchema` | `src/models/put-asset-model-interface-relationship-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

