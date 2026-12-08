import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  createGatewayResponseSchema,
  type CreateGatewayResponse,
} from "../models/create-gateway-response.js";
import {
  describeGatewayCapabilityConfigurationResponseSchema,
  type DescribeGatewayCapabilityConfigurationResponse,
} from "../models/describe-gateway-capability-configuration-response.js";
import {
  describeGatewayResponseSchema,
  type DescribeGatewayResponse,
} from "../models/describe-gateway-response.js";
import {
  gatewaysCapability20200301RequestSchema,
  type GatewaysCapability20200301Request,
} from "../models/gateways-capability20200301-request.js";
import {
  gateways20200301RequestUpdateGatewaySchema,
  type Gateways20200301RequestUpdateGateway,
} from "../models/gateways20200301-request-update-gateway.js";
import {
  gateways20200301RequestSchema,
  type Gateways20200301Request,
} from "../models/gateways20200301-request.js";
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
import { listGatewaysResponseSchema, type ListGatewaysResponse } from "../models/list-gateways-response.js";
import {
  resourceAlreadyExistsExceptionSchema,
  type ResourceAlreadyExistsException,
} from "../models/resource-already-exists-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateGatewayCapabilityConfigurationResponseSchema,
  type UpdateGatewayCapabilityConfigurationResponse,
} from "../models/update-gateway-capability-configuration-response.js";
import type { Servers } from "../servers.js";

export class Gateways {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Gateway
   *
   * @remarks
   * Creates a gateway, which is a virtual or edge device that delivers industrial data streams from
   * local servers to IoT SiteWise. For more information, see Ingesting data using a gateway in the
   * IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Gateways.CreateGatewayError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGateway(
    request: Gateways.CreateGatewayRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateGatewayResponse, Gateways.CreateGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/20200301/gateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gateways20200301RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGatewayResponseSchema },
        errorFactory: Gateways.CreateGatewayError,
      },
      options,
    );
  }

  /**
   * Delete Gateway
   *
   * @remarks
   * Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files
   * remain in your gateway's file system.
   *
   * @returns Success
   *
   * @throws {@link Gateways.DeleteGatewayError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGateway(
    request: Gateways.DeleteGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Gateways.DeleteGatewayError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/20200301/gateways/{gatewayId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayId", value: request.gatewayId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Gateways.DeleteGatewayError,
      },
      options,
    );
  }

  /**
   * Describe Gateway
   *
   * @remarks
   * Retrieves information about a gateway.
   *
   * @returns Success
   *
   * @throws {@link Gateways.DescribeGatewayError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGateway(
    request: Gateways.DescribeGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeGatewayResponse, Gateways.DescribeGatewayError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/20200301/gateways/{gatewayId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayId", value: request.gatewayId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeGatewayResponseSchema },
        errorFactory: Gateways.DescribeGatewayError,
      },
      options,
    );
  }

  /**
   * Describe Gateway Capability Configuration
   *
   * @remarks
   * Each gateway capability defines data sources for a gateway. This is the namespace of the
   * gateway capability. . The namespace follows the format service:capability:version, where:
   * service - The service providing the capability, or iotsitewise. capability - The specific
   * capability type. Options include: opcuacollector for the OPC UA data source collector, or
   * publisher for data publisher capability. version - The version number of the capability. Option
   * include 2 for Classic streams, V2 gateways, and 3 for MQTT-enabled, V3 gateways. After updating
   * a capability configuration, the sync status becomes OUT_OF_SYNC until the gateway processes the
   * configuration.Use DescribeGatewayCapabilityConfiguration to check the sync status and verify
   * the configuration was applied. A gateway can have multiple capability configurations with
   * different namespaces.
   *
   * @returns Success
   *
   * @throws {@link Gateways.DescribeGatewayCapabilityConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGatewayCapabilityConfiguration(
    request: Gateways.DescribeGatewayCapabilityConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeGatewayCapabilityConfigurationResponse,
    Gateways.DescribeGatewayCapabilityConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/20200301/gateways/{gatewayId}/capability/{capabilityNamespace}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "gatewayId", value: request.gatewayId, schema: s.string() },
          { name: "capabilityNamespace", value: request.capabilityNamespace, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeGatewayCapabilityConfigurationResponseSchema },
        errorFactory: Gateways.DescribeGatewayCapabilityConfigurationError,
      },
      options,
    );
  }

  /**
   * List Gateways
   *
   * @remarks
   * Retrieves a paginated list of gateways.
   *
   * @returns Success
   *
   * @throws {@link Gateways.ListGatewaysError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGateways(
    request: Gateways.ListGatewaysRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGatewaysResponse, Gateways.ListGatewaysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/20200301/gateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGatewaysResponseSchema },
        errorFactory: Gateways.ListGatewaysError,
      },
      options,
    );
  }

  /**
   * Update Gateway
   *
   * @remarks
   * Updates a gateway's name.
   *
   * @returns Success
   *
   * @throws {@link Gateways.UpdateGatewayError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGateway(
    request: Gateways.UpdateGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Gateways.UpdateGatewayError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/20200301/gateways/{gatewayId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayId", value: request.gatewayId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gateways20200301RequestUpdateGatewaySchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Gateways.UpdateGatewayError,
      },
      options,
    );
  }

  /**
   * Update Gateway Capability Configuration
   *
   * @remarks
   * Updates a gateway capability configuration or defines a new capability configuration. Each
   * gateway capability defines data sources for a gateway. Important workflow notes: Each gateway
   * capability defines data sources for a gateway. This is the namespace of the gateway capability.
   * . The namespace follows the format service:capability:version, where: service - The service
   * providing the capability, or iotsitewise. capability - The specific capability type. Options
   * include: opcuacollector for the OPC UA data source collector, or publisher for data publisher
   * capability. version - The version number of the capability. Option include 2 for Classic
   * streams, V2 gateways, and 3 for MQTT-enabled, V3 gateways. After updating a capability
   * configuration, the sync status becomes OUT_OF_SYNC until the gateway processes the
   * configuration.Use DescribeGatewayCapabilityConfiguration to check the sync status and verify
   * the configuration was applied. A gateway can have multiple capability configurations with
   * different namespaces.
   *
   * @returns Success
   *
   * @throws {@link Gateways.UpdateGatewayCapabilityConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGatewayCapabilityConfiguration(
    request: Gateways.UpdateGatewayCapabilityConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateGatewayCapabilityConfigurationResponse,
    Gateways.UpdateGatewayCapabilityConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/20200301/gateways/{gatewayId}/capability"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "gatewayId", value: request.gatewayId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => gatewaysCapability20200301RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGatewayCapabilityConfigurationResponseSchema },
        errorFactory: Gateways.UpdateGatewayCapabilityConfigurationError,
      },
      options,
    );
  }
}

export namespace Gateways {
  export type CreateGatewayRequest = {
    body?: Gateways20200301Request;
  };

  export class CreateGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceAlreadyExistsException", ResourceAlreadyExistsException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGatewayError> = [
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
        on: 409,
        kind: "resourceAlreadyExistsException",
        decode: { kind: "json", schema: resourceAlreadyExistsExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteGatewayRequest = {
    /** The ID of the gateway to delete. */
    gatewayId: string;
  };

  export class DeleteGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGatewayError> = [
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

  export type DescribeGatewayRequest = {
    /** The ID of the gateway device. */
    gatewayId: string;
  };

  export class DescribeGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGatewayError> = [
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

  export type DescribeGatewayCapabilityConfigurationRequest = {
    /** The ID of the gateway that defines the capability configuration. */
    gatewayId: string;
    /**
     * The namespace of the capability configuration. For example, if you configure OPC UA sources
     * for an MQTT-enabled gateway, your OPC-UA capability configuration has the namespace
     * iotsitewise:opcuacollector:3.
     */
    capabilityNamespace: string;
  };

  export class DescribeGatewayCapabilityConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGatewayCapabilityConfigurationError> = [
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

  export type ListGatewaysRequest = {
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListGatewaysError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewaysError> = [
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

  export type UpdateGatewayRequest = {
    /** The ID of the gateway to update. */
    gatewayId: string;
    body?: Gateways20200301RequestUpdateGateway;
  };

  export class UpdateGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayError> = [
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

  export type UpdateGatewayCapabilityConfigurationRequest = {
    /** The ID of the gateway to be updated. */
    gatewayId: string;
    body?: GatewaysCapability20200301Request;
  };

  export class UpdateGatewayCapabilityConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayCapabilityConfigurationError> = [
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
