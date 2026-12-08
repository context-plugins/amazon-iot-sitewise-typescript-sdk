import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  assetModelsInterfaceAssetModelInterfaceRelationshipRequestSchema,
  type AssetModelsInterfaceAssetModelInterfaceRelationshipRequest,
} from "../models/asset-models-interface-asset-model-interface-relationship-request.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  deleteAssetModelInterfaceRelationshipResponseSchema,
  type DeleteAssetModelInterfaceRelationshipResponse,
} from "../models/delete-asset-model-interface-relationship-response.js";
import {
  describeAssetModelInterfaceRelationshipResponseSchema,
  type DescribeAssetModelInterfaceRelationshipResponse,
} from "../models/describe-asset-model-interface-relationship-response.js";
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
  putAssetModelInterfaceRelationshipResponseSchema,
  type PutAssetModelInterfaceRelationshipResponse,
} from "../models/put-asset-model-interface-relationship-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class AssetModelInterfaceRelationship {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Asset Model Interface Relationship
   *
   * @remarks
   * Deletes an interface relationship between an asset model and an interface asset model.
   *
   * @returns Success
   *
   * @throws {@link AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssetModelInterfaceRelationship(
    request: AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteAssetModelInterfaceRelationshipResponse,
    AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/asset-models/{assetModelId}/interface/{interfaceAssetModelId}/asset-model-interface-relationship",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetModelId", value: request.assetModelId, schema: s.string() },
          { name: "interfaceAssetModelId", value: request.interfaceAssetModelId, schema: s.string() },
        ],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAssetModelInterfaceRelationshipResponseSchema },
        errorFactory: AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError,
      },
      options,
    );
  }

  /**
   * Describe Asset Model Interface Relationship
   *
   * @remarks
   * Retrieves information about an interface relationship between an asset model and an interface
   * asset model.
   *
   * @returns Success
   *
   * @throws {@link AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssetModelInterfaceRelationship(
    request: AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeAssetModelInterfaceRelationshipResponse,
    AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/asset-models/{assetModelId}/interface/{interfaceAssetModelId}/asset-model-interface-relationship",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetModelId", value: request.assetModelId, schema: s.string() },
          { name: "interfaceAssetModelId", value: request.interfaceAssetModelId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAssetModelInterfaceRelationshipResponseSchema },
        errorFactory: AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError,
      },
      options,
    );
  }

  /**
   * Put Asset Model Interface Relationship
   *
   * @remarks
   * Creates or updates an interface relationship between an asset model and an interface asset
   * model. This operation applies an interface to an asset model.
   *
   * @returns Success
   *
   * @throws {@link AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAssetModelInterfaceRelationship(
    request: AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipRequest,
    options?: RequestOptions,
  ): ApiPromise<
    PutAssetModelInterfaceRelationshipResponse,
    AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/asset-models/{assetModelId}/interface/{interfaceAssetModelId}/asset-model-interface-relationship",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetModelId", value: request.assetModelId, schema: s.string() },
          { name: "interfaceAssetModelId", value: request.interfaceAssetModelId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetModelsInterfaceAssetModelInterfaceRelationshipRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putAssetModelInterfaceRelationshipResponseSchema },
        errorFactory: AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError,
      },
      options,
    );
  }
}

export namespace AssetModelInterfaceRelationship {
  export type DeleteAssetModelInterfaceRelationshipRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID.
     */
    assetModelId: string;
    /**
     * The ID of the interface asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID.
     */
    interfaceAssetModelId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeleteAssetModelInterfaceRelationshipError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetModelInterfaceRelationshipError> = [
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

  export type DescribeAssetModelInterfaceRelationshipRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID.
     */
    assetModelId: string;
    /**
     * The ID of the interface asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID.
     */
    interfaceAssetModelId: string;
  };

  export class DescribeAssetModelInterfaceRelationshipError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssetModelInterfaceRelationshipError> = [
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

  export type PutAssetModelInterfaceRelationshipRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID.
     */
    assetModelId: string;
    /**
     * The ID of the interface asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID.
     */
    interfaceAssetModelId: string;
    body?: AssetModelsInterfaceAssetModelInterfaceRelationshipRequest;
  };

  export class PutAssetModelInterfaceRelationshipError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAssetModelInterfaceRelationshipError> = [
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
