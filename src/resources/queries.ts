import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  describeQueryResponseSchema,
  type DescribeQueryResponse,
} from "../models/describe-query-response.js";
import { executeQueryResponseSchema, type ExecuteQueryResponse } from "../models/execute-query-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { listQueriesResponseSchema, type ListQueriesResponse } from "../models/list-queries-response.js";
import {
  queriesExecutionRequestSchema,
  type QueriesExecutionRequest,
} from "../models/queries-execution-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { startQueryResponseSchema, type StartQueryResponse } from "../models/start-query-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  workspacesQueriesRequestSchema,
  type WorkspacesQueriesRequest,
} from "../models/workspaces-queries-request.js";
import type { Servers } from "../servers.js";

export class Queries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Query
   *
   * @remarks
   * Retrieves information about a query, including its status.
   *
   * @returns Success
   *
   * @throws {@link Queries.DescribeQueryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeQuery(
    request: Queries.DescribeQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeQueryResponse, Queries.DescribeQueryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/queries/{queryId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "queryId", value: request.queryId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeQueryResponseSchema },
        errorFactory: Queries.DescribeQueryError,
      },
      options,
    );
  }

  /**
   * Execute Query
   *
   * @remarks
   * Run SQL queries to retrieve metadata and time-series data from asset models, assets,
   * measurements, metrics, transforms, and aggregates.
   *
   * @returns Success
   *
   * @throws {@link Queries.ExecuteQueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  executeQuery(
    request: Queries.ExecuteQueryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ExecuteQueryResponse, Queries.ExecuteQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queries/execution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queriesExecutionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: executeQueryResponseSchema },
        errorFactory: Queries.ExecuteQueryError,
      },
      options,
    );
  }

  /**
   * List Queries
   *
   * @remarks
   * Retrieves a paginated list of queries for a workspace.
   *
   * @returns Success
   *
   * @throws {@link Queries.ListQueriesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueries(
    request: Queries.ListQueriesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueriesResponse, Queries.ListQueriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/queries"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [
          { name: "filter", value: request.filter, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueriesResponseSchema },
        errorFactory: Queries.ListQueriesError,
      },
      options,
    );
  }

  /**
   * Start Query
   *
   * @remarks
   * Starts an asynchronous SQL query against workspace telemetry, annotations, data segment, and
   * dataset data.
   *
   * @returns Success
   *
   * @throws {@link Queries.StartQueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startQuery(
    request: Queries.StartQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<StartQueryResponse, Queries.StartQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/queries"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesQueriesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startQueryResponseSchema },
        errorFactory: Queries.StartQueryError,
      },
      options,
    );
  }
}

export namespace Queries {
  export type DescribeQueryRequest = {
    /** The name of the workspace associated with the query. */
    workspaceName: string;
    /** The unique identifier for the query execution. */
    queryId: string;
  };

  export class DescribeQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeQueryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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

  export type ExecuteQueryRequest = {
    body?: QueriesExecutionRequest;
  };

  export class ExecuteQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteQueryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListQueriesRequest = {
    /** The name of the workspace to list queries for. */
    workspaceName: string;
    /**
     * An optional filter to return only queries with the specified status. The value must be one of
     * the supported query statuses: SUBMITTED, RUNNING, COMPLETED, FAILED, CANCELED, or CANCELING.
     */
    filter?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListQueriesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueriesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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

  export type StartQueryRequest = {
    /** The name of the workspace to query. */
    workspaceName: string;
    body?: WorkspacesQueriesRequest;
  };

  export class StartQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartQueryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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
