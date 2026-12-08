<!-- Generated file — do not edit; regenerated with the SDK. -->

# Assets — operations

Accessor: `client.assets` · Source: `src/resources/assets.ts` · 15 operations · Request and error types: namespace `Assets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-iot-sitewise`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAssets

- **Signature**: `associateAssets(request: Assets.AssociateAssetsRequest, options?: RequestOptions): ApiPromise<string, Assets.AssociateAssetsError>`
- **Wire**: `POST /assets/{assetId}/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.AssociateAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.AssociateAssetsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `body` | `body` | `AssetsAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetsAssociateRequest` | `assetsAssociateRequestSchema` | `src/models/assets-associate-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchAssociateProjectAssets

- **Signature**: `batchAssociateProjectAssets(request: Assets.BatchAssociateProjectAssetsRequest, options?: RequestOptions): ApiPromise<BatchAssociateProjectAssetsResponse, Assets.BatchAssociateProjectAssetsError>`
- **Wire**: `POST /projects/{projectId}/assets/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchAssociateProjectAssetsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.BatchAssociateProjectAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.BatchAssociateProjectAssetsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `projectId` | `path` | `string` | yes |
| `body` | `body` | `ProjectsAssetsAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProjectsAssetsAssociateRequest` | `projectsAssetsAssociateRequestSchema` | `src/models/projects-assets-associate-request.ts` |
| `BatchAssociateProjectAssetsResponse` | `batchAssociateProjectAssetsResponseSchema` | `src/models/batch-associate-project-assets-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchDisassociateProjectAssets

- **Signature**: `batchDisassociateProjectAssets(request: Assets.BatchDisassociateProjectAssetsRequest, options?: RequestOptions): ApiPromise<BatchDisassociateProjectAssetsResponse, Assets.BatchDisassociateProjectAssetsError>`
- **Wire**: `POST /projects/{projectId}/assets/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDisassociateProjectAssetsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.BatchDisassociateProjectAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.BatchDisassociateProjectAssetsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `projectId` | `path` | `string` | yes |
| `body` | `body` | `ProjectsAssetsDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProjectsAssetsDisassociateRequest` | `projectsAssetsDisassociateRequestSchema` | `src/models/projects-assets-disassociate-request.ts` |
| `BatchDisassociateProjectAssetsResponse` | `batchDisassociateProjectAssetsResponseSchema` | `src/models/batch-disassociate-project-assets-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createAsset

- **Signature**: `createAsset(request?: Assets.CreateAssetRequest, options?: RequestOptions): ApiPromise<CreateAssetResponse, Assets.CreateAssetError>`
- **Wire**: `POST /assets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAssetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.CreateAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"limitExceededException"` [410] `LimitExceededException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.CreateAssetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetsRequest` | `assetsRequestSchema` | `src/models/assets-request.ts` |
| `CreateAssetResponse` | `createAssetResponseSchema` | `src/models/create-asset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAsset

- **Signature**: `deleteAsset(request: Assets.DeleteAssetRequest, options?: RequestOptions): ApiPromise<DeleteAssetResponse, Assets.DeleteAssetError>`
- **Wire**: `DELETE /assets/{assetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAssetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.DeleteAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.DeleteAssetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `clientToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAssetResponse` | `deleteAssetResponseSchema` | `src/models/delete-asset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAsset

- **Signature**: `describeAsset(request: Assets.DescribeAssetRequest, options?: RequestOptions): ApiPromise<DescribeAssetResponse, Assets.DescribeAssetError>`
- **Wire**: `GET /assets/{assetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAssetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.DescribeAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.DescribeAssetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `excludeProperties` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAssetResponse` | `describeAssetResponseSchema` | `src/models/describe-asset-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeAssetProperty

- **Signature**: `describeAssetProperty(request: Assets.DescribeAssetPropertyRequest, options?: RequestOptions): ApiPromise<DescribeAssetPropertyResponse, Assets.DescribeAssetPropertyError>`
- **Wire**: `GET /assets/{assetId}/properties/{propertyId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAssetPropertyResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.DescribeAssetPropertyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.DescribeAssetPropertyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `propertyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAssetPropertyResponse` | `describeAssetPropertyResponseSchema` | `src/models/describe-asset-property-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateAssets

- **Signature**: `disassociateAssets(request: Assets.DisassociateAssetsRequest, options?: RequestOptions): ApiPromise<string, Assets.DisassociateAssetsError>`
- **Wire**: `POST /assets/{assetId}/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.DisassociateAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.DisassociateAssetsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `body` | `body` | `AssetsDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetsDisassociateRequest` | `assetsDisassociateRequestSchema` | `src/models/assets-disassociate-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetProperties

- **Signature**: `listAssetProperties(request: Assets.ListAssetPropertiesRequest, options?: RequestOptions): ApiPromise<ListAssetPropertiesResponse, Assets.ListAssetPropertiesError>`
- **Wire**: `GET /assets/{assetId}/properties`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetPropertiesResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.ListAssetPropertiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.ListAssetPropertiesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `filter` | `query` | `FilterListAssetProperties` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FilterListAssetProperties` | `filterListAssetPropertiesSchema` | `src/models/filter-list-asset-properties.ts` |
| `ListAssetPropertiesResponse` | `listAssetPropertiesResponseSchema` | `src/models/list-asset-properties-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssetRelationships

- **Signature**: `listAssetRelationships(request: Assets.ListAssetRelationshipsRequest, options?: RequestOptions): ApiPromise<ListAssetRelationshipsResponse, Assets.ListAssetRelationshipsError>`
- **Wire**: `GET /assets/{assetId}/assetRelationships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetRelationshipsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.ListAssetRelationshipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.ListAssetRelationshipsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `traversalType` | `query` | `TraversalType` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TraversalType` | `traversalTypeSchema` | `src/models/traversal-type.ts` |
| `ListAssetRelationshipsResponse` | `listAssetRelationshipsResponseSchema` | `src/models/list-asset-relationships-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssets

- **Signature**: `listAssets(request?: Assets.ListAssetsRequest, options?: RequestOptions): ApiPromise<ListAssetsResponse, Assets.ListAssetsError>`
- **Wire**: `GET /assets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.ListAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.ListAssetsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `assetModelId` | `query` | `string` | no |
| `filter` | `query` | `FilterAwsIoTSiteWiseAssetsApi` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FilterAwsIoTSiteWiseAssetsApi` | `filterAwsIoTSiteWiseAssetsApiSchema` | `src/models/filter-aws-io-tsite-wise-assets-api.ts` |
| `ListAssetsResponse` | `listAssetsResponseSchema` | `src/models/list-assets-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAssociatedAssets

- **Signature**: `listAssociatedAssets(request: Assets.ListAssociatedAssetsRequest, options?: RequestOptions): ApiPromise<ListAssociatedAssetsResponse, Assets.ListAssociatedAssetsError>`
- **Wire**: `GET /assets/{assetId}/hierarchies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssociatedAssetsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.ListAssociatedAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.ListAssociatedAssetsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `hierarchyId` | `query` | `string` | no |
| `traversalDirection` | `query` | `TraversalDirection` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TraversalDirection` | `traversalDirectionSchema` | `src/models/traversal-direction.ts` |
| `ListAssociatedAssetsResponse` | `listAssociatedAssetsResponseSchema` | `src/models/list-associated-assets-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listProjectAssets

- **Signature**: `listProjectAssets(request: Assets.ListProjectAssetsRequest, options?: RequestOptions): ApiPromise<ListProjectAssetsResponse, Assets.ListProjectAssetsError>`
- **Wire**: `GET /projects/{projectId}/assets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProjectAssetsResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.ListProjectAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.ListProjectAssetsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `projectId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProjectAssetsResponse` | `listProjectAssetsResponseSchema` | `src/models/list-project-assets-response.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAsset

- **Signature**: `updateAsset(request: Assets.UpdateAssetRequest, options?: RequestOptions): ApiPromise<UpdateAssetResponse, Assets.UpdateAssetError>`
- **Wire**: `PUT /assets/{assetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAssetResponse`
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.UpdateAssetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.UpdateAssetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `body` | `body` | `AssetsRequestUpdateAsset` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetsRequestUpdateAsset` | `assetsRequestUpdateAssetSchema` | `src/models/assets-request-update-asset.ts` |
| `UpdateAssetResponse` | `updateAssetResponseSchema` | `src/models/update-asset-response.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateAssetProperty

- **Signature**: `updateAssetProperty(request: Assets.UpdateAssetPropertyRequest, options?: RequestOptions): ApiPromise<string, Assets.UpdateAssetPropertyError>`
- **Wire**: `PUT /assets/{assetId}/properties/{propertyId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonIotSitewiseError` with `kind: "api"`, an instance of `Assets.UpdateAssetPropertyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictingOperationException"` [409] `ConflictingOperationException` · `"internalFailureException"` [500] `InternalFailureException` · `"invalidRequestException"` [400] `InvalidRequestException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Assets.UpdateAssetPropertyRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `assetId` | `path` | `string` | yes |
| `propertyId` | `path` | `string` | yes |
| `body` | `body` | `AssetsPropertiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssetsPropertiesRequest` | `assetsPropertiesRequestSchema` | `src/models/assets-properties-request.ts` |
| `ConflictingOperationException` | `conflictingOperationExceptionSchema` | `src/models/conflicting-operation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `InvalidRequestException` | `invalidRequestExceptionSchema` | `src/models/invalid-request-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

