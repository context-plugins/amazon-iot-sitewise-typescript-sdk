import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDashboardResponseSchema,
  type CreateDashboardResponse,
} from "../models/create-dashboard-response.js";
import {
  dashboardsRequestUpdateDashboardSchema,
  type DashboardsRequestUpdateDashboard,
} from "../models/dashboards-request-update-dashboard.js";
import { dashboardsRequestSchema, type DashboardsRequest } from "../models/dashboards-request.js";
import {
  describeDashboardResponseSchema,
  type DescribeDashboardResponse,
} from "../models/describe-dashboard-response.js";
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
  listDashboardsResponseSchema,
  type ListDashboardsResponse,
} from "../models/list-dashboards-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Dashboards {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dashboard
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Creates a dashboard in an IoT SiteWise Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.CreateDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDashboard(
    request: Dashboards.CreateDashboardRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDashboardResponse, Dashboards.CreateDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/dashboards"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dashboardsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDashboardResponseSchema },
        errorFactory: Dashboards.CreateDashboardError,
      },
      options,
    );
  }

  /**
   * Delete Dashboard
   *
   * @remarks
   * Deletes a dashboard from IoT SiteWise Monitor.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.DeleteDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDashboard(
    request: Dashboards.DeleteDashboardRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Dashboards.DeleteDashboardError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/dashboards/{dashboardId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "dashboardId", value: request.dashboardId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Dashboards.DeleteDashboardError,
      },
      options,
    );
  }

  /**
   * Describe Dashboard
   *
   * @remarks
   * Retrieves information about a dashboard.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.DescribeDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDashboard(
    request: Dashboards.DescribeDashboardRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDashboardResponse, Dashboards.DescribeDashboardError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dashboards/{dashboardId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "dashboardId", value: request.dashboardId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDashboardResponseSchema },
        errorFactory: Dashboards.DescribeDashboardError,
      },
      options,
    );
  }

  /**
   * List Dashboards
   *
   * @remarks
   * Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.ListDashboardsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDashboards(
    request: Dashboards.ListDashboardsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDashboardsResponse, Dashboards.ListDashboardsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/dashboards"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "projectId", value: request.projectId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDashboardsResponseSchema },
        errorFactory: Dashboards.ListDashboardsError,
      },
      options,
    );
  }

  /**
   * Update Dashboard
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Updates an IoT SiteWise Monitor dashboard.
   *
   * @returns Success
   *
   * @throws {@link Dashboards.UpdateDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDashboard(
    request: Dashboards.UpdateDashboardRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Dashboards.UpdateDashboardError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/dashboards/{dashboardId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "dashboardId", value: request.dashboardId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dashboardsRequestUpdateDashboardSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Dashboards.UpdateDashboardError,
      },
      options,
    );
  }
}

export namespace Dashboards {
  export type CreateDashboardRequest = {
    body?: DashboardsRequest;
  };

  export class CreateDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDashboardError> = [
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

  export type DeleteDashboardRequest = {
    /** The ID of the dashboard to delete. */
    dashboardId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeleteDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDashboardError> = [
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

  export type DescribeDashboardRequest = {
    /** The ID of the dashboard. */
    dashboardId: string;
  };

  export class DescribeDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDashboardError> = [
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

  export type ListDashboardsRequest = {
    /** The ID of the project. */
    projectId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListDashboardsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDashboardsError> = [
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

  export type UpdateDashboardRequest = {
    /** The ID of the dashboard to update. */
    dashboardId: string;
    body?: DashboardsRequestUpdateDashboard;
  };

  export class UpdateDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDashboardError> = [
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
