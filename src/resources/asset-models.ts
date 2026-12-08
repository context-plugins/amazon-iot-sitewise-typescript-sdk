import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  assetModelTypeListAssetModelsSchema,
  type AssetModelTypeListAssetModels,
} from "../models/asset-model-type-list-asset-models.js";
import {
  assetModelsRequestUpdateAssetModelSchema,
  type AssetModelsRequestUpdateAssetModel,
} from "../models/asset-models-request-update-asset-model.js";
import { assetModelsRequestSchema, type AssetModelsRequest } from "../models/asset-models-request.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  createAssetModelResponseSchema,
  type CreateAssetModelResponse,
} from "../models/create-asset-model-response.js";
import {
  deleteAssetModelResponseSchema,
  type DeleteAssetModelResponse,
} from "../models/delete-asset-model-response.js";
import {
  describeAssetModelResponseSchema,
  type DescribeAssetModelResponse,
} from "../models/describe-asset-model-response.js";
import { filterSchema, type Filter } from "../models/filter.js";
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
  listAssetModelPropertiesResponseSchema,
  type ListAssetModelPropertiesResponse,
} from "../models/list-asset-model-properties-response.js";
import {
  listAssetModelsResponseSchema,
  type ListAssetModelsResponse,
} from "../models/list-asset-models-response.js";
import {
  listInterfaceRelationshipsResponseSchema,
  type ListInterfaceRelationshipsResponse,
} from "../models/list-interface-relationships-response.js";
import { matchForVersionTypeSchema, type MatchForVersionType } from "../models/match-for-version-type.js";
import {
  preconditionFailedExceptionSchema,
  type PreconditionFailedException,
} from "../models/precondition-failed-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAssetModelResponseSchema,
  type UpdateAssetModelResponse,
} from "../models/update-asset-model-response.js";
import type { Servers } from "../servers.js";

export class AssetModels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Asset Model
   *
   * @remarks
   * Creates an asset model from specified property and hierarchy definitions. You create assets
   * from asset models. With asset models, you can easily create assets of the same type that have
   * standardized definitions. Each asset created from a model inherits the asset model's property
   * and hierarchy definitions. For more information, see Defining asset models in the IoT SiteWise
   * User Guide. You can create three types of asset models, ASSET_MODEL, COMPONENT_MODEL, or an
   * INTERFACE. ASSET_MODEL – (default) An asset model that you can use to create assets. Can't be
   * included as a component in another asset model. COMPONENT_MODEL – A reusable component that you
   * can include in the composite models of other asset models. You can't create assets directly
   * from this type of asset model. INTERFACE – An interface is a type of model that defines a
   * standard structure that can be applied to different asset models.
   *
   * @returns Success
   *
   * @throws {@link AssetModels.CreateAssetModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAssetModel(
    request: AssetModels.CreateAssetModelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAssetModelResponse, AssetModels.CreateAssetModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/asset-models"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetModelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssetModelResponseSchema },
        errorFactory: AssetModels.CreateAssetModelError,
      },
      options,
    );
  }

  /**
   * Delete Asset Model
   *
   * @remarks
   * Deletes an asset model. This action can't be undone. You must delete all assets created from an
   * asset model before you can delete the model. Also, you can't delete an asset model if a parent
   * asset model exists that contains a property formula expression that depends on the asset model
   * that you want to delete. For more information, see Deleting assets and models in the IoT
   * SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link AssetModels.DeleteAssetModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssetModel(
    request: AssetModels.DeleteAssetModelRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAssetModelResponse, AssetModels.DeleteAssetModelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetModelId", value: request.assetModelId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [
          { name: "If-Match", value: request.ifMatch, schema: s.optional(s.string()) },
          { name: "If-None-Match", value: request.ifNoneMatch, schema: s.optional(s.string()) },
          {
            name: "Match-For-Version-Type",
            value: request.matchForVersionType,
            schema: s.optional(s.lazy(() => matchForVersionTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAssetModelResponseSchema },
        errorFactory: AssetModels.DeleteAssetModelError,
      },
      options,
    );
  }

  /**
   * Describe Asset Model
   *
   * @remarks
   * Retrieves information about an asset model. This includes details about the asset model's
   * properties, hierarchies, composite models, and any interface relationships if the asset model
   * implements interfaces.
   *
   * @returns Success
   *
   * @throws {@link AssetModels.DescribeAssetModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssetModel(
    request: AssetModels.DescribeAssetModelRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAssetModelResponse, AssetModels.DescribeAssetModelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetModelId", value: request.assetModelId, schema: s.string() }],
        query: [
          { name: "excludeProperties", value: request.excludeProperties, schema: s.optional(s.boolean()) },
          { name: "assetModelVersion", value: request.assetModelVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAssetModelResponseSchema },
        errorFactory: AssetModels.DescribeAssetModelError,
      },
      options,
    );
  }

  /**
   * List Asset Model Properties
   *
   * @remarks
   * Retrieves a paginated list of properties associated with an asset model. If you update
   * properties associated with the model before you finish listing all the properties, you need to
   * start all over again.
   *
   * @returns Success
   *
   * @throws {@link AssetModels.ListAssetModelPropertiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetModelProperties(
    request: AssetModels.ListAssetModelPropertiesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetModelPropertiesResponse, AssetModels.ListAssetModelPropertiesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}/properties"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetModelId", value: request.assetModelId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "filter", value: request.filter, schema: s.optional(s.lazy(() => filterSchema)) },
          { name: "assetModelVersion", value: request.assetModelVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetModelPropertiesResponseSchema },
        errorFactory: AssetModels.ListAssetModelPropertiesError,
      },
      options,
    );
  }

  /**
   * List Asset Models
   *
   * @remarks
   * Retrieves a paginated list of summaries of all asset models.
   *
   * @returns Success
   *
   * @throws {@link AssetModels.ListAssetModelsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetModels(
    request: AssetModels.ListAssetModelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAssetModelsResponse, AssetModels.ListAssetModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/asset-models"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "assetModelTypes",
            value: request.assetModelTypes,
            schema: s.optional(s.array(s.lazy(() => assetModelTypeListAssetModelsSchema))),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "assetModelVersion", value: request.assetModelVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetModelsResponseSchema },
        errorFactory: AssetModels.ListAssetModelsError,
      },
      options,
    );
  }

  /**
   * List Interface Relationships
   *
   * @remarks
   * Retrieves a paginated list of asset models that have a specific interface asset model applied
   * to them.
   *
   * @returns Success
   *
   * @throws {@link AssetModels.ListInterfaceRelationshipsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInterfaceRelationships(
    request: AssetModels.ListInterfaceRelationshipsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInterfaceRelationshipsResponse, AssetModels.ListInterfaceRelationshipsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/interface/{interfaceAssetModelId}/asset-models"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "interfaceAssetModelId", value: request.interfaceAssetModelId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInterfaceRelationshipsResponseSchema },
        errorFactory: AssetModels.ListInterfaceRelationshipsError,
      },
      options,
    );
  }

  /**
   * Update Asset Model
   *
   * @remarks
   * Updates an asset model and all of the assets that were created from the model. Each asset
   * created from the model inherits the updated asset model's property and hierarchy definitions.
   * For more information, see Updating assets and models in the IoT SiteWise User Guide. If you
   * remove a property from an asset model, IoT SiteWise deletes all previous data for that
   * property. You can’t change the type or data type of an existing property. To replace an
   * existing asset model property with a new one with the same name, do the following: Submit an
   * UpdateAssetModel request with the entire existing property removed. Submit a second
   * UpdateAssetModel request that includes the new property. The new asset property will have the
   * same name as the previous one and IoT SiteWise will generate a new unique id.
   *
   * @returns Success
   *
   * @throws {@link AssetModels.UpdateAssetModelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssetModel(
    request: AssetModels.UpdateAssetModelRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssetModelResponse, AssetModels.UpdateAssetModelError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetModelId", value: request.assetModelId, schema: s.string() }],
        query: [],
        headers: [
          { name: "If-Match", value: request.ifMatch, schema: s.optional(s.string()) },
          { name: "If-None-Match", value: request.ifNoneMatch, schema: s.optional(s.string()) },
          {
            name: "Match-For-Version-Type",
            value: request.matchForVersionType,
            schema: s.optional(s.lazy(() => matchForVersionTypeSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetModelsRequestUpdateAssetModelSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssetModelResponseSchema },
        errorFactory: AssetModels.UpdateAssetModelError,
      },
      options,
    );
  }
}

export namespace AssetModels {
  export type CreateAssetModelRequest = {
    body?: AssetModelsRequest;
  };

  export class CreateAssetModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssetModelError> = [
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

  export type DeleteAssetModelRequest = {
    /**
     * The ID of the asset model to delete. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
    /**
     * The expected current entity tag (ETag) for the asset model’s latest or active version
     * (specified using matchForVersionType). The delete request is rejected if the tag does not
     * match the latest or active version's current entity tag. See Optimistic locking for asset
     * model writes in the IoT SiteWise User Guide.
     */
    ifMatch?: string;
    /**
     * Accepts * to reject the delete request if an active version (specified using
     * matchForVersionType as ACTIVE) already exists for the asset model.
     */
    ifNoneMatch?: string;
    /**
     * Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match
     * or If-None-Match headers to determine the target ETag for the delete operation.
     */
    matchForVersionType?: MatchForVersionType;
  };

  export class DeleteAssetModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"preconditionFailedException", PreconditionFailedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetModelError> = [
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
        on: 412,
        kind: "preconditionFailedException",
        decode: { kind: "json", schema: preconditionFailedExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeAssetModelRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
    /** Whether or not to exclude asset model properties from the response. */
    excludeProperties?: boolean;
    /**
     * The version alias that specifies the latest or active version of the asset model. The details
     * are returned in the response. The default value is LATEST. See Asset model versions in the
     * IoT SiteWise User Guide.
     */
    assetModelVersion?: string;
  };

  export class DescribeAssetModelError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssetModelError> = [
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

  export type ListAssetModelPropertiesRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return for each paginated request. If not specified, the
     * default value is 50.
     */
    maxResults?: number;
    /**
     * Filters the requested list of asset model properties. You can choose one of the following
     * options: ALL – The list includes all asset model properties for a given asset model ID. BASE
     * – The list includes only base asset model properties for a given asset model ID. Default:
     * BASE
     */
    filter?: Filter;
    /**
     * The version alias that specifies the latest or active version of the asset model. The details
     * are returned in the response. The default value is LATEST. See Asset model versions in the
     * IoT SiteWise User Guide.
     */
    assetModelVersion?: string;
  };

  export class ListAssetModelPropertiesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetModelPropertiesError> = [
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

  export type ListAssetModelsRequest = {
    /**
     * The type of asset model. If you don't provide an assetModelTypes, all types of asset models
     * are returned. ASSET_MODEL – An asset model that you can use to create assets. Can't be
     * included as a component in another asset model. COMPONENT_MODEL – A reusable component that
     * you can include in the composite models of other asset models. You can't create assets
     * directly from this type of asset model. INTERFACE – An interface is a type of model that
     * defines a standard structure that can be applied to different asset models.
     */
    assetModelTypes?: AssetModelTypeListAssetModels[];
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
    /**
     * The version alias that specifies the latest or active version of the asset model. The details
     * are returned in the response. The default value is LATEST. See Asset model versions in the
     * IoT SiteWise User Guide.
     */
    assetModelVersion?: string;
  };

  export class ListAssetModelsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetModelsError> = [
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

  export type ListInterfaceRelationshipsRequest = {
    /**
     * The ID of the interface asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID.
     */
    interfaceAssetModelId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListInterfaceRelationshipsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInterfaceRelationshipsError> = [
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

  export type UpdateAssetModelRequest = {
    /**
     * The ID of the asset model to update. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
    /**
     * The expected current entity tag (ETag) for the asset model’s latest or active version
     * (specified using matchForVersionType). The update request is rejected if the tag does not
     * match the latest or active version's current entity tag. See Optimistic locking for asset
     * model writes in the IoT SiteWise User Guide.
     */
    ifMatch?: string;
    /**
     * Accepts * to reject the update request if an active version (specified using
     * matchForVersionType as ACTIVE) already exists for the asset model.
     */
    ifNoneMatch?: string;
    /**
     * Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match
     * or If-None-Match headers to determine the target ETag for the update operation.
     */
    matchForVersionType?: MatchForVersionType;
    body?: AssetModelsRequestUpdateAssetModel;
  };

  export class UpdateAssetModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"preconditionFailedException", PreconditionFailedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssetModelError> = [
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
        on: 412,
        kind: "preconditionFailedException",
        decode: { kind: "json", schema: preconditionFailedExceptionSchema },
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
