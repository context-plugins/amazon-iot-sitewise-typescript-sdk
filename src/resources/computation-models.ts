import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { computationModelTypeSchema, type ComputationModelType } from "../models/computation-model-type.js";
import {
  computationModelsDataBindingUsagesRequestSchema,
  type ComputationModelsDataBindingUsagesRequest,
} from "../models/computation-models-data-binding-usages-request.js";
import {
  computationModelsRequestUpdateComputationModelSchema,
  type ComputationModelsRequestUpdateComputationModel,
} from "../models/computation-models-request-update-computation-model.js";
import {
  computationModelsRequestSchema,
  type ComputationModelsRequest,
} from "../models/computation-models-request.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  createComputationModelResponseSchema,
  type CreateComputationModelResponse,
} from "../models/create-computation-model-response.js";
import {
  deleteComputationModelResponseSchema,
  type DeleteComputationModelResponse,
} from "../models/delete-computation-model-response.js";
import {
  describeComputationModelResponseSchema,
  type DescribeComputationModelResponse,
} from "../models/describe-computation-model-response.js";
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
  listComputationModelDataBindingUsagesResponseSchema,
  type ListComputationModelDataBindingUsagesResponse,
} from "../models/list-computation-model-data-binding-usages-response.js";
import {
  listComputationModelsResponseSchema,
  type ListComputationModelsResponse,
} from "../models/list-computation-models-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateComputationModelResponseSchema,
  type UpdateComputationModelResponse,
} from "../models/update-computation-model-response.js";
import type { Servers } from "../servers.js";

export class ComputationModels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Computation Model
   *
   * @remarks
   * Create a computation model with a configuration and data binding.
   *
   * @returns Success
   *
   * @throws {@link ComputationModels.CreateComputationModelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createComputationModel(
    request: ComputationModels.CreateComputationModelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateComputationModelResponse, ComputationModels.CreateComputationModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/computation-models"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => computationModelsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createComputationModelResponseSchema },
        errorFactory: ComputationModels.CreateComputationModelError,
      },
      options,
    );
  }

  /**
   * Delete Computation Model
   *
   * @remarks
   * Deletes a computation model. This action can't be undone.
   *
   * @returns Success
   *
   * @throws {@link ComputationModels.DeleteComputationModelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteComputationModel(
    request: ComputationModels.DeleteComputationModelRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteComputationModelResponse, ComputationModels.DeleteComputationModelError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/computation-models/{computationModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "computationModelId", value: request.computationModelId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteComputationModelResponseSchema },
        errorFactory: ComputationModels.DeleteComputationModelError,
      },
      options,
    );
  }

  /**
   * Describe Computation Model
   *
   * @remarks
   * Retrieves information about a computation model.
   *
   * @returns Success
   *
   * @throws {@link ComputationModels.DescribeComputationModelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeComputationModel(
    request: ComputationModels.DescribeComputationModelRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeComputationModelResponse, ComputationModels.DescribeComputationModelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/computation-models/{computationModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "computationModelId", value: request.computationModelId, schema: s.string() }],
        query: [
          {
            name: "computationModelVersion",
            value: request.computationModelVersion,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeComputationModelResponseSchema },
        errorFactory: ComputationModels.DescribeComputationModelError,
      },
      options,
    );
  }

  /**
   * List Computation Model Data Binding Usages
   *
   * @remarks
   * Lists all data binding usages for computation models. This allows to identify where specific
   * data bindings are being utilized across the computation models. This track dependencies between
   * data sources and computation models.
   *
   * @returns Success
   *
   * @throws {@link ComputationModels.ListComputationModelDataBindingUsagesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComputationModelDataBindingUsages(
    request: ComputationModels.ListComputationModelDataBindingUsagesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListComputationModelDataBindingUsagesResponse,
    ComputationModels.ListComputationModelDataBindingUsagesError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/computation-models/data-binding-usages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => computationModelsDataBindingUsagesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listComputationModelDataBindingUsagesResponseSchema },
        errorFactory: ComputationModels.ListComputationModelDataBindingUsagesError,
      },
      options,
    );
  }

  /**
   * List Computation Models
   *
   * @remarks
   * Retrieves a paginated list of summaries of all computation models.
   *
   * @returns Success
   *
   * @throws {@link ComputationModels.ListComputationModelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComputationModels(
    request: ComputationModels.ListComputationModelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListComputationModelsResponse, ComputationModels.ListComputationModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/computation-models"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "computationModelType",
            value: request.computationModelType,
            schema: s.optional(s.lazy(() => computationModelTypeSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listComputationModelsResponseSchema },
        errorFactory: ComputationModels.ListComputationModelsError,
      },
      options,
    );
  }

  /**
   * Update Computation Model
   *
   * @remarks
   * Updates the computation model.
   *
   * @returns Success
   *
   * @throws {@link ComputationModels.UpdateComputationModelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateComputationModel(
    request: ComputationModels.UpdateComputationModelRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateComputationModelResponse, ComputationModels.UpdateComputationModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/computation-models/{computationModelId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "computationModelId", value: request.computationModelId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => computationModelsRequestUpdateComputationModelSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateComputationModelResponseSchema },
        errorFactory: ComputationModels.UpdateComputationModelError,
      },
      options,
    );
  }
}

export namespace ComputationModels {
  export type CreateComputationModelRequest = {
    body?: ComputationModelsRequest;
  };

  export class CreateComputationModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateComputationModelError> = [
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

  export type DeleteComputationModelRequest = {
    /** The ID of the computation model. */
    computationModelId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeleteComputationModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteComputationModelError> = [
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

  export type DescribeComputationModelRequest = {
    /** The ID of the computation model. */
    computationModelId: string;
    /** The version of the computation model. */
    computationModelVersion?: string;
  };

  export class DescribeComputationModelError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComputationModelError> = [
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

  export type ListComputationModelDataBindingUsagesRequest = {
    body?: ComputationModelsDataBindingUsagesRequest;
  };

  export class ListComputationModelDataBindingUsagesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComputationModelDataBindingUsagesError> = [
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

  export type ListComputationModelsRequest = {
    /**
     * The type of computation model. If a computationModelType is not provided, all types of
     * computation models are returned.
     */
    computationModelType?: ComputationModelType;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
  };

  export class ListComputationModelsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComputationModelsError> = [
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

  export type UpdateComputationModelRequest = {
    /** The ID of the computation model. */
    computationModelId: string;
    body?: ComputationModelsRequestUpdateComputationModel;
  };

  export class UpdateComputationModelError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateComputationModelError> = [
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
}
