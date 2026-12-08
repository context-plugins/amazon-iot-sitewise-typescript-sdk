import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  assetsAssociateRequestSchema,
  type AssetsAssociateRequest,
} from "../models/assets-associate-request.js";
import {
  assetsDisassociateRequestSchema,
  type AssetsDisassociateRequest,
} from "../models/assets-disassociate-request.js";
import {
  assetsPropertiesRequestSchema,
  type AssetsPropertiesRequest,
} from "../models/assets-properties-request.js";
import {
  assetsRequestUpdateAssetSchema,
  type AssetsRequestUpdateAsset,
} from "../models/assets-request-update-asset.js";
import { assetsRequestSchema, type AssetsRequest } from "../models/assets-request.js";
import {
  batchAssociateProjectAssetsResponseSchema,
  type BatchAssociateProjectAssetsResponse,
} from "../models/batch-associate-project-assets-response.js";
import {
  batchDisassociateProjectAssetsResponseSchema,
  type BatchDisassociateProjectAssetsResponse,
} from "../models/batch-disassociate-project-assets-response.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import { createAssetResponseSchema, type CreateAssetResponse } from "../models/create-asset-response.js";
import { deleteAssetResponseSchema, type DeleteAssetResponse } from "../models/delete-asset-response.js";
import {
  describeAssetPropertyResponseSchema,
  type DescribeAssetPropertyResponse,
} from "../models/describe-asset-property-response.js";
import {
  describeAssetResponseSchema,
  type DescribeAssetResponse,
} from "../models/describe-asset-response.js";
import {
  filterAwsIoTSiteWiseAssetsApiSchema,
  type FilterAwsIoTSiteWiseAssetsApi,
} from "../models/filter-aws-io-tsite-wise-assets-api.js";
import {
  filterListAssetPropertiesSchema,
  type FilterListAssetProperties,
} from "../models/filter-list-asset-properties.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listAssetPropertiesResponseSchema,
  type ListAssetPropertiesResponse,
} from "../models/list-asset-properties-response.js";
import {
  listAssetRelationshipsResponseSchema,
  type ListAssetRelationshipsResponse,
} from "../models/list-asset-relationships-response.js";
import { listAssetsResponseSchema, type ListAssetsResponse } from "../models/list-assets-response.js";
import {
  listAssociatedAssetsResponseSchema,
  type ListAssociatedAssetsResponse,
} from "../models/list-associated-assets-response.js";
import {
  listProjectAssetsResponseSchema,
  type ListProjectAssetsResponse,
} from "../models/list-project-assets-response.js";
import {
  projectsAssetsAssociateRequestSchema,
  type ProjectsAssetsAssociateRequest,
} from "../models/projects-assets-associate-request.js";
import {
  projectsAssetsDisassociateRequestSchema,
  type ProjectsAssetsDisassociateRequest,
} from "../models/projects-assets-disassociate-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { traversalDirectionSchema, type TraversalDirection } from "../models/traversal-direction.js";
import { traversalTypeSchema, type TraversalType } from "../models/traversal-type.js";
import { updateAssetResponseSchema, type UpdateAssetResponse } from "../models/update-asset-response.js";
import type { Servers } from "../servers.js";

export class Assets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Assets
   *
   * @remarks
   * Associates a child asset with the given parent asset through a hierarchy defined in the parent
   * asset's model. For more information, see Associating assets in the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Assets.AssociateAssetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateAssets(
    request: Assets.AssociateAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Assets.AssociateAssetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assets/{assetId}/associate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetsAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Assets.AssociateAssetsError,
      },
      options,
    );
  }

  /**
   * Batch Associate Project Assets
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Associates a group (batch) of assets with an IoT SiteWise
   * Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Assets.BatchAssociateProjectAssetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateProjectAssets(
    request: Assets.BatchAssociateProjectAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchAssociateProjectAssetsResponse, Assets.BatchAssociateProjectAssetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/projects/{projectId}/assets/associate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsAssetsAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateProjectAssetsResponseSchema },
        errorFactory: Assets.BatchAssociateProjectAssetsError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Project Assets
   *
   * @remarks
   * Disassociates a group (batch) of assets from an IoT SiteWise Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Assets.BatchDisassociateProjectAssetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateProjectAssets(
    request: Assets.BatchDisassociateProjectAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDisassociateProjectAssetsResponse, Assets.BatchDisassociateProjectAssetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/projects/{projectId}/assets/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsAssetsDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateProjectAssetsResponseSchema },
        errorFactory: Assets.BatchDisassociateProjectAssetsError,
      },
      options,
    );
  }

  /**
   * Create Asset
   *
   * @remarks
   * Creates an asset from an existing asset model. For more information, see Creating assets in the
   * IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Assets.CreateAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAsset(
    request: Assets.CreateAssetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAssetResponse, Assets.CreateAssetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => assetsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createAssetResponseSchema },
        errorFactory: Assets.CreateAssetError,
      },
      options,
    );
  }

  /**
   * Delete Asset
   *
   * @remarks
   * Deletes an asset. This action can't be undone. For more information, see Deleting assets and
   * models in the IoT SiteWise User Guide. You can't delete an asset that's associated to another
   * asset. For more information, see DisassociateAssets.
   *
   * @returns Success
   *
   * @throws {@link Assets.DeleteAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAsset(
    request: Assets.DeleteAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAssetResponse, Assets.DeleteAssetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/assets/{assetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAssetResponseSchema },
        errorFactory: Assets.DeleteAssetError,
      },
      options,
    );
  }

  /**
   * Describe Asset
   *
   * @remarks
   * Retrieves information about an asset.
   *
   * @returns Success
   *
   * @throws {@link Assets.DescribeAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAsset(
    request: Assets.DescribeAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAssetResponse, Assets.DescribeAssetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [
          { name: "excludeProperties", value: request.excludeProperties, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAssetResponseSchema },
        errorFactory: Assets.DescribeAssetError,
      },
      options,
    );
  }

  /**
   * Describe Asset Property
   *
   * @remarks
   * Retrieves information about an asset property. When you call this operation for an attribute
   * property, this response includes the default attribute value that you define in the asset
   * model. If you update the default value in the model, this operation's response includes the new
   * default value. This operation doesn't return the value of the asset property. To get the value
   * of an asset property, use GetAssetPropertyValue.
   *
   * @returns Success
   *
   * @throws {@link Assets.DescribeAssetPropertyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssetProperty(
    request: Assets.DescribeAssetPropertyRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAssetPropertyResponse, Assets.DescribeAssetPropertyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/properties/{propertyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetId", value: request.assetId, schema: s.string() },
          { name: "propertyId", value: request.propertyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAssetPropertyResponseSchema },
        errorFactory: Assets.DescribeAssetPropertyError,
      },
      options,
    );
  }

  /**
   * Disassociate Assets
   *
   * @remarks
   * Disassociates a child asset from the given parent asset through a hierarchy defined in the
   * parent asset's model.
   *
   * @returns Success
   *
   * @throws {@link Assets.DisassociateAssetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateAssets(
    request: Assets.DisassociateAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Assets.DisassociateAssetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assets/{assetId}/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetsDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Assets.DisassociateAssetsError,
      },
      options,
    );
  }

  /**
   * List Asset Properties
   *
   * @remarks
   * Retrieves a paginated list of properties associated with an asset. If you update properties
   * associated with the model before you finish listing all the properties, you need to start all
   * over again.
   *
   * @returns Success
   *
   * @throws {@link Assets.ListAssetPropertiesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetProperties(
    request: Assets.ListAssetPropertiesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetPropertiesResponse, Assets.ListAssetPropertiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/properties"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "filter",
            value: request.filter,
            schema: s.optional(s.lazy(() => filterListAssetPropertiesSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetPropertiesResponseSchema },
        errorFactory: Assets.ListAssetPropertiesError,
      },
      options,
    );
  }

  /**
   * List Asset Relationships
   *
   * @remarks
   * Retrieves a paginated list of asset relationships for an asset. You can use this operation to
   * identify an asset's root asset and all associated assets between that asset and its root.
   *
   * @returns Success
   *
   * @throws {@link Assets.ListAssetRelationshipsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetRelationships(
    request: Assets.ListAssetRelationshipsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetRelationshipsResponse, Assets.ListAssetRelationshipsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/assetRelationships"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [
          { name: "traversalType", value: request.traversalType, schema: traversalTypeSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetRelationshipsResponseSchema },
        errorFactory: Assets.ListAssetRelationshipsError,
      },
      options,
    );
  }

  /**
   * List Assets
   *
   * @remarks
   * Retrieves a paginated list of asset summaries. You can use this operation to do the following:
   * List assets based on a specific asset model. List top-level assets. You can't use this
   * operation to list all assets. To retrieve summaries for all of your assets, use ListAssetModels
   * to get all of your asset model IDs. Then, use ListAssets to get all assets for each asset
   * model.
   *
   * @returns Success
   *
   * @throws {@link Assets.ListAssetsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssets(
    request: Assets.ListAssetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAssetsResponse, Assets.ListAssetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "assetModelId", value: request.assetModelId, schema: s.optional(s.string()) },
          {
            name: "filter",
            value: request.filter,
            schema: s.optional(s.lazy(() => filterAwsIoTSiteWiseAssetsApiSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetsResponseSchema },
        errorFactory: Assets.ListAssetsError,
      },
      options,
    );
  }

  /**
   * List Associated Assets
   *
   * @remarks
   * Retrieves a paginated list of associated assets. You can use this operation to do the
   * following: CHILD - List all child assets associated to the asset. PARENT - List the asset's
   * parent asset.
   *
   * @returns Success
   *
   * @throws {@link Assets.ListAssociatedAssetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssociatedAssets(
    request: Assets.ListAssociatedAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssociatedAssetsResponse, Assets.ListAssociatedAssetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/hierarchies"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [
          { name: "hierarchyId", value: request.hierarchyId, schema: s.optional(s.string()) },
          {
            name: "traversalDirection",
            value: request.traversalDirection,
            schema: s.optional(s.lazy(() => traversalDirectionSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssociatedAssetsResponseSchema },
        errorFactory: Assets.ListAssociatedAssetsError,
      },
      options,
    );
  }

  /**
   * List Project Assets
   *
   * @remarks
   * Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Assets.ListProjectAssetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProjectAssets(
    request: Assets.ListProjectAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProjectAssetsResponse, Assets.ListProjectAssetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/projects/{projectId}/assets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProjectAssetsResponseSchema },
        errorFactory: Assets.ListProjectAssetsError,
      },
      options,
    );
  }

  /**
   * Update Asset
   *
   * @remarks
   * Updates an asset's name. For more information, see Updating assets and models in the IoT
   * SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Assets.UpdateAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAsset(
    request: Assets.UpdateAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssetResponse, Assets.UpdateAssetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assets/{assetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetsRequestUpdateAssetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssetResponseSchema },
        errorFactory: Assets.UpdateAssetError,
      },
      options,
    );
  }

  /**
   * Update Asset Property
   *
   * @remarks
   * Updates an asset property's alias and notification state. This operation overwrites the
   * property's existing alias and notification state. To keep your existing property's alias or
   * notification state, you must include the existing values in the UpdateAssetProperty request.
   * For more information, see DescribeAssetProperty.
   *
   * @returns Success
   *
   * @throws {@link Assets.UpdateAssetPropertyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssetProperty(
    request: Assets.UpdateAssetPropertyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Assets.UpdateAssetPropertyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assets/{assetId}/properties/{propertyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetId", value: request.assetId, schema: s.string() },
          { name: "propertyId", value: request.propertyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetsPropertiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Assets.UpdateAssetPropertyError,
      },
      options,
    );
  }
}

export namespace Assets {
  export type AssociateAssetsRequest = {
    /**
     * The ID of the parent asset. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    body?: AssetsAssociateRequest;
  };

  export class AssociateAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAssetsError> = [
      {
        on: 409,
        kind: "conflictingOperationException",
        decode: { kind: "json", schema: conflictingOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchAssociateProjectAssetsRequest = {
    /** The ID of the project to which to associate the assets. */
    projectId: string;
    body?: ProjectsAssetsAssociateRequest;
  };

  export class BatchAssociateProjectAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateProjectAssetsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchDisassociateProjectAssetsRequest = {
    /** The ID of the project from which to disassociate the assets. */
    projectId: string;
    body?: ProjectsAssetsDisassociateRequest;
  };

  export class BatchDisassociateProjectAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateProjectAssetsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateAssetRequest = {
    body?: AssetsRequest;
  };

  export class CreateAssetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssetError> = [
      {
        on: 409,
        kind: "conflictingOperationException",
        decode: { kind: "json", schema: conflictingOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 410,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteAssetRequest = {
    /**
     * The ID of the asset to delete. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeleteAssetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetError> = [
      {
        on: 409,
        kind: "conflictingOperationException",
        decode: { kind: "json", schema: conflictingOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeAssetRequest = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /** Whether or not to exclude asset properties from the response. */
    excludeProperties?: boolean;
  };

  export class DescribeAssetError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssetError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeAssetPropertyRequest = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The ID of the asset property. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId: string;
  };

  export class DescribeAssetPropertyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssetPropertyError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociateAssetsRequest = {
    /**
     * The ID of the parent asset from which to disassociate the child asset. This can be either the
     * actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For
     * more information, see Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    body?: AssetsDisassociateRequest;
  };

  export class DisassociateAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAssetsError> = [
      {
        on: 409,
        kind: "conflictingOperationException",
        decode: { kind: "json", schema: conflictingOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAssetPropertiesRequest = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return for each paginated request. If not specified, the
     * default value is 50.
     */
    maxResults?: number;
    /**
     * Filters the requested list of asset properties. You can choose one of the following options:
     * ALL – The list includes all asset properties for a given asset model ID. BASE – The list
     * includes only base asset properties for a given asset model ID. Default: BASE
     */
    filter?: FilterListAssetProperties;
  };

  export class ListAssetPropertiesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetPropertiesError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAssetRelationshipsRequest = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The type of traversal to use to identify asset relationships. Choose the following option:
     * PATH_TO_ROOT – Identify the asset's parent assets up to the root asset. The asset that you
     * specify in assetId is the first result in the list of assetRelationshipSummaries, and the
     * root asset is the last result.
     */
    traversalType: TraversalType;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
  };

  export class ListAssetRelationshipsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetRelationshipsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAssetsRequest = {
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
    /**
     * The ID of the asset model by which to filter the list of assets. This parameter is required
     * if you choose ALL for filter. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId?: string;
    /**
     * The filter for the requested list of assets. Choose one of the following options: ALL – The
     * list includes all assets for a given asset model ID. The assetModelId parameter is required
     * if you filter by ALL. TOP_LEVEL – The list includes only top-level assets in the asset
     * hierarchy tree. Default: ALL
     */
    filter?: FilterAwsIoTSiteWiseAssetsApi;
  };

  export class ListAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAssociatedAssetsRequest = {
    /**
     * The ID of the asset to query. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * (Optional) If you don't provide a hierarchyId, all the immediate assets in the
     * traversalDirection will be returned. The ID of the hierarchy by which child assets are
     * associated to the asset. (This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.) For more information, see Asset
     * hierarchies in the IoT SiteWise User Guide.
     */
    hierarchyId?: string;
    /**
     * The direction to list associated assets. Choose one of the following options: CHILD – The
     * list includes all child assets associated to the asset. PARENT – The list includes the
     * asset's parent asset. Default: CHILD
     */
    traversalDirection?: TraversalDirection;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListAssociatedAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssociatedAssetsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListProjectAssetsRequest = {
    /** The ID of the project. */
    projectId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListProjectAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProjectAssetsError> = [
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateAssetRequest = {
    /**
     * The ID of the asset to update. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    body?: AssetsRequestUpdateAsset;
  };

  export class UpdateAssetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssetError> = [
      {
        on: 409,
        kind: "conflictingOperationException",
        decode: { kind: "json", schema: conflictingOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateAssetPropertyRequest = {
    /**
     * The ID of the asset to be updated. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The ID of the asset property to be updated. This can be either the actual ID in UUID format,
     * or else externalId: followed by the external ID, if it has one. For more information, see
     * Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId: string;
    body?: AssetsPropertiesRequest;
  };

  export class UpdateAssetPropertyError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssetPropertyError> = [
      {
        on: 409,
        kind: "conflictingOperationException",
        decode: { kind: "json", schema: conflictingOperationExceptionSchema },
      },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
