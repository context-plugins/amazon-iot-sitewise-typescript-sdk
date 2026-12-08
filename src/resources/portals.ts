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
import { createPortalResponseSchema, type CreatePortalResponse } from "../models/create-portal-response.js";
import { deletePortalResponseSchema, type DeletePortalResponse } from "../models/delete-portal-response.js";
import {
  describePortalResponseSchema,
  type DescribePortalResponse,
} from "../models/describe-portal-response.js";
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
import { listPortalsResponseSchema, type ListPortalsResponse } from "../models/list-portals-response.js";
import {
  portalsRequestUpdatePortalSchema,
  type PortalsRequestUpdatePortal,
} from "../models/portals-request-update-portal.js";
import { portalsRequestSchema, type PortalsRequest } from "../models/portals-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updatePortalResponseSchema, type UpdatePortalResponse } from "../models/update-portal-response.js";
import type { Servers } from "../servers.js";

export class Portals {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Portal
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Creates a portal, which can contain projects and
   * dashboards. IoT SiteWise Monitor uses IAM Identity Center or IAM to authenticate portal users
   * and manage user permissions. Before you can sign in to a new portal, you must add at least one
   * identity to that portal. For more information, see Adding or removing portal administrators in
   * the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Portals.CreatePortalError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPortal(
    request: Portals.CreatePortalRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePortalResponse, Portals.CreatePortalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/portals"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => portalsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createPortalResponseSchema },
        errorFactory: Portals.CreatePortalError,
      },
      options,
    );
  }

  /**
   * Delete Portal
   *
   * @remarks
   * Deletes a portal from IoT SiteWise Monitor.
   *
   * @returns Success
   *
   * @throws {@link Portals.DeletePortalError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePortal(
    request: Portals.DeletePortalRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePortalResponse, Portals.DeletePortalError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/portals/{portalId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "portalId", value: request.portalId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePortalResponseSchema },
        errorFactory: Portals.DeletePortalError,
      },
      options,
    );
  }

  /**
   * Describe Portal
   *
   * @remarks
   * Retrieves information about a portal.
   *
   * @returns Success
   *
   * @throws {@link Portals.DescribePortalError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePortal(
    request: Portals.DescribePortalRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribePortalResponse, Portals.DescribePortalError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/portals/{portalId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "portalId", value: request.portalId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePortalResponseSchema },
        errorFactory: Portals.DescribePortalError,
      },
      options,
    );
  }

  /**
   * List Portals
   *
   * @remarks
   * Retrieves a paginated list of IoT SiteWise Monitor portals.
   *
   * @returns Success
   *
   * @throws {@link Portals.ListPortalsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPortals(
    request: Portals.ListPortalsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPortalsResponse, Portals.ListPortalsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/portals"),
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
        success: { kind: "json", schema: listPortalsResponseSchema },
        errorFactory: Portals.ListPortalsError,
      },
      options,
    );
  }

  /**
   * Update Portal
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Updates an IoT SiteWise Monitor portal.
   *
   * @returns Success
   *
   * @throws {@link Portals.UpdatePortalError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePortal(
    request: Portals.UpdatePortalRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePortalResponse, Portals.UpdatePortalError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/portals/{portalId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "portalId", value: request.portalId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => portalsRequestUpdatePortalSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePortalResponseSchema },
        errorFactory: Portals.UpdatePortalError,
      },
      options,
    );
  }
}

export namespace Portals {
  export type CreatePortalRequest = {
    body?: PortalsRequest;
  };

  export class CreatePortalError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePortalError> = [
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

  export type DeletePortalRequest = {
    /** The ID of the portal to delete. */
    portalId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeletePortalError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePortalError> = [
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

  export type DescribePortalRequest = {
    /** The ID of the portal. */
    portalId: string;
  };

  export class DescribePortalError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePortalError> = [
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

  export type ListPortalsRequest = {
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListPortalsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPortalsError> = [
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

  export type UpdatePortalRequest = {
    /** The ID of the portal to update. */
    portalId: string;
    body?: PortalsRequestUpdatePortal;
  };

  export class UpdatePortalError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePortalError> = [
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
