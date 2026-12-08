import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  assetModelsCompositeModelsRequestUpdateAssetModelCompositeModelSchema,
  type AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel,
} from "../models/asset-models-composite-models-request-update-asset-model-composite-model.js";
import {
  assetModelsCompositeModelsRequestSchema,
  type AssetModelsCompositeModelsRequest,
} from "../models/asset-models-composite-models-request.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  createAssetModelCompositeModelResponseSchema,
  type CreateAssetModelCompositeModelResponse,
} from "../models/create-asset-model-composite-model-response.js";
import {
  deleteAssetModelCompositeModelResponseSchema,
  type DeleteAssetModelCompositeModelResponse,
} from "../models/delete-asset-model-composite-model-response.js";
import {
  describeAssetCompositeModelResponseSchema,
  type DescribeAssetCompositeModelResponse,
} from "../models/describe-asset-composite-model-response.js";
import {
  describeAssetModelCompositeModelResponseSchema,
  type DescribeAssetModelCompositeModelResponse,
} from "../models/describe-asset-model-composite-model-response.js";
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
  listAssetModelCompositeModelsResponseSchema,
  type ListAssetModelCompositeModelsResponse,
} from "../models/list-asset-model-composite-models-response.js";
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
  updateAssetModelCompositeModelResponseSchema,
  type UpdateAssetModelCompositeModelResponse,
} from "../models/update-asset-model-composite-model-response.js";
import type { Servers } from "../servers.js";

export class CompositeModels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Asset Model Composite Model
   *
   * @remarks
   * Creates a custom composite model from specified property and hierarchy definitions. There are
   * two types of custom composite models, inline and component-model-based. Use
   * component-model-based custom composite models to define standard, reusable components. A
   * component-model-based custom composite model consists of a name, a description, and the ID of
   * the component model it references. A component-model-based custom composite model has no
   * properties of its own; its referenced component model provides its associated properties to any
   * created assets. For more information, see Custom composite models (Components) in the IoT
   * SiteWise User Guide. Use inline custom composite models to organize the properties of an asset
   * model. The properties of inline custom composite models are local to the asset model where they
   * are included and can't be used to create multiple assets. To create a component-model-based
   * model, specify the composedAssetModelId of an existing asset model with assetModelType of
   * COMPONENT_MODEL. To create an inline model, specify the assetModelCompositeModelProperties and
   * don't include an composedAssetModelId.
   *
   * @returns Success
   *
   * @throws {@link CompositeModels.CreateAssetModelCompositeModelError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAssetModelCompositeModel(
    request: CompositeModels.CreateAssetModelCompositeModelRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAssetModelCompositeModelResponse, CompositeModels.CreateAssetModelCompositeModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}/composite-models"),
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
          schema: s.optional(s.lazy(() => assetModelsCompositeModelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssetModelCompositeModelResponseSchema },
        errorFactory: CompositeModels.CreateAssetModelCompositeModelError,
      },
      options,
    );
  }

  /**
   * Delete Asset Model Composite Model
   *
   * @remarks
   * Deletes a composite model. This action can't be undone. You must delete all assets created from
   * a composite model before you can delete the model. Also, you can't delete a composite model if
   * a parent asset model exists that contains a property formula expression that depends on the
   * asset model that you want to delete. For more information, see Deleting assets and models in
   * the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link CompositeModels.DeleteAssetModelCompositeModelError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssetModelCompositeModel(
    request: CompositeModels.DeleteAssetModelCompositeModelRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAssetModelCompositeModelResponse, CompositeModels.DeleteAssetModelCompositeModelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/asset-models/{assetModelId}/composite-models/{assetModelCompositeModelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetModelId", value: request.assetModelId, schema: s.string() },
          {
            name: "assetModelCompositeModelId",
            value: request.assetModelCompositeModelId,
            schema: s.string(),
          },
        ],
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
        success: { kind: "json", schema: deleteAssetModelCompositeModelResponseSchema },
        errorFactory: CompositeModels.DeleteAssetModelCompositeModelError,
      },
      options,
    );
  }

  /**
   * Describe Asset Composite Model
   *
   * @remarks
   * Retrieves information about an asset composite model (also known as an asset component). An
   * AssetCompositeModel is an instance of an AssetModelCompositeModel. If you want to see
   * information about the model this is based on, call DescribeAssetModelCompositeModel.
   *
   * @returns Success
   *
   * @throws {@link CompositeModels.DescribeAssetCompositeModelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssetCompositeModel(
    request: CompositeModels.DescribeAssetCompositeModelRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAssetCompositeModelResponse, CompositeModels.DescribeAssetCompositeModelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/composite-models/{assetCompositeModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetId", value: request.assetId, schema: s.string() },
          { name: "assetCompositeModelId", value: request.assetCompositeModelId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAssetCompositeModelResponseSchema },
        errorFactory: CompositeModels.DescribeAssetCompositeModelError,
      },
      options,
    );
  }

  /**
   * Describe Asset Model Composite Model
   *
   * @remarks
   * Retrieves information about an asset model composite model (also known as an asset model
   * component). For more information, see Custom composite models (Components) in the IoT SiteWise
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link CompositeModels.DescribeAssetModelCompositeModelError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssetModelCompositeModel(
    request: CompositeModels.DescribeAssetModelCompositeModelRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeAssetModelCompositeModelResponse,
    CompositeModels.DescribeAssetModelCompositeModelError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/asset-models/{assetModelId}/composite-models/{assetModelCompositeModelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetModelId", value: request.assetModelId, schema: s.string() },
          {
            name: "assetModelCompositeModelId",
            value: request.assetModelCompositeModelId,
            schema: s.string(),
          },
        ],
        query: [
          { name: "assetModelVersion", value: request.assetModelVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAssetModelCompositeModelResponseSchema },
        errorFactory: CompositeModels.DescribeAssetModelCompositeModelError,
      },
      options,
    );
  }

  /**
   * List Asset Model Composite Models
   *
   * @remarks
   * Retrieves a paginated list of composite models associated with the asset model
   *
   * @returns Success
   *
   * @throws {@link CompositeModels.ListAssetModelCompositeModelsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetModelCompositeModels(
    request: CompositeModels.ListAssetModelCompositeModelsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetModelCompositeModelsResponse, CompositeModels.ListAssetModelCompositeModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}/composite-models"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetModelId", value: request.assetModelId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "assetModelVersion", value: request.assetModelVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetModelCompositeModelsResponseSchema },
        errorFactory: CompositeModels.ListAssetModelCompositeModelsError,
      },
      options,
    );
  }

  /**
   * Update Asset Model Composite Model
   *
   * @remarks
   * Updates a composite model and all of the assets that were created from the model. Each asset
   * created from the model inherits the updated asset model's property and hierarchy definitions.
   * For more information, see Updating assets and models in the IoT SiteWise User Guide. If you
   * remove a property from a composite asset model, IoT SiteWise deletes all previous data for that
   * property. You can’t change the type or data type of an existing property. To replace an
   * existing composite asset model property with a new one with the same name, do the following:
   * Submit an UpdateAssetModelCompositeModel request with the entire existing property removed.
   * Submit a second UpdateAssetModelCompositeModel request that includes the new property. The new
   * asset property will have the same name as the previous one and IoT SiteWise will generate a new
   * unique id.
   *
   * @returns Success
   *
   * @throws {@link CompositeModels.UpdateAssetModelCompositeModelError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssetModelCompositeModel(
    request: CompositeModels.UpdateAssetModelCompositeModelRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssetModelCompositeModelResponse, CompositeModels.UpdateAssetModelCompositeModelError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/asset-models/{assetModelId}/composite-models/{assetModelCompositeModelId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetModelId", value: request.assetModelId, schema: s.string() },
          {
            name: "assetModelCompositeModelId",
            value: request.assetModelCompositeModelId,
            schema: s.string(),
          },
        ],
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
          schema: s.optional(
            s.lazy(() => assetModelsCompositeModelsRequestUpdateAssetModelCompositeModelSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateAssetModelCompositeModelResponseSchema },
        errorFactory: CompositeModels.UpdateAssetModelCompositeModelError,
      },
      options,
    );
  }
}

export namespace CompositeModels {
  export type CreateAssetModelCompositeModelRequest = {
    /** The ID of the asset model this composite model is a part of. */
    assetModelId: string;
    /**
     * The expected current entity tag (ETag) for the asset model’s latest or active version
     * (specified using matchForVersionType). The create request is rejected if the tag does not
     * match the latest or active version's current entity tag. See Optimistic locking for asset
     * model writes in the IoT SiteWise User Guide.
     */
    ifMatch?: string;
    /**
     * Accepts * to reject the create request if an active version (specified using
     * matchForVersionType as ACTIVE) already exists for the asset model.
     */
    ifNoneMatch?: string;
    /**
     * Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match
     * or If-None-Match headers to determine the target ETag for the create operation.
     */
    matchForVersionType?: MatchForVersionType;
    body?: AssetModelsCompositeModelsRequest;
  };

  export class CreateAssetModelCompositeModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"preconditionFailedException", PreconditionFailedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssetModelCompositeModelError> = [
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

  export type DeleteAssetModelCompositeModelRequest = {
    /** The ID of the asset model, in UUID format. */
    assetModelId: string;
    /** The ID of a composite model on this asset model. */
    assetModelCompositeModelId: string;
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

  export class DeleteAssetModelCompositeModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"preconditionFailedException", PreconditionFailedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetModelCompositeModelError> = [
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

  export type DescribeAssetCompositeModelRequest = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The ID of a composite model on this asset. This can be either the actual ID in UUID format,
     * or else externalId: followed by the external ID, if it has one. For more information, see
     * Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetCompositeModelId: string;
  };

  export class DescribeAssetCompositeModelError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssetCompositeModelError> = [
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

  export type DescribeAssetModelCompositeModelRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
    /**
     * The ID of a composite model on this asset model. This can be either the actual ID in UUID
     * format, or else externalId: followed by the external ID, if it has one. For more information,
     * see Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelCompositeModelId: string;
    /**
     * The version alias that specifies the latest or active version of the asset model. The details
     * are returned in the response. The default value is LATEST. See Asset model versions in the
     * IoT SiteWise User Guide.
     */
    assetModelVersion?: string;
  };

  export class DescribeAssetModelCompositeModelError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssetModelCompositeModelError> = [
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

  export type ListAssetModelCompositeModelsRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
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

  export class ListAssetModelCompositeModelsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetModelCompositeModelsError> = [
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

  export type UpdateAssetModelCompositeModelRequest = {
    /** The ID of the asset model, in UUID format. */
    assetModelId: string;
    /** The ID of a composite model on this asset model. */
    assetModelCompositeModelId: string;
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
    body?: AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel;
  };

  export class UpdateAssetModelCompositeModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"preconditionFailedException", PreconditionFailedException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssetModelCompositeModelError> = [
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
