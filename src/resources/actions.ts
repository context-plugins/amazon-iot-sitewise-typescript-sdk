import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { actionsRequestSchema, type ActionsRequest } from "../models/actions-request.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  describeActionResponseSchema,
  type DescribeActionResponse,
} from "../models/describe-action-response.js";
import {
  executeActionResponseSchema,
  type ExecuteActionResponse,
} from "../models/execute-action-response.js";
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
import { listActionsResponseSchema, type ListActionsResponse } from "../models/list-actions-response.js";
import {
  resolveToResourceTypeSchema,
  type ResolveToResourceType,
} from "../models/resolve-to-resource-type.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { targetResourceTypeSchema, type TargetResourceType } from "../models/target-resource-type.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Actions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Action
   *
   * @remarks
   * Retrieves information about an action.
   *
   * @returns Success
   *
   * @throws {@link Actions.DescribeActionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAction(
    request: Actions.DescribeActionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeActionResponse, Actions.DescribeActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/actions/{actionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "actionId", value: request.actionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeActionResponseSchema },
        errorFactory: Actions.DescribeActionError,
      },
      options,
    );
  }

  /**
   * Execute Action
   *
   * @remarks
   * Executes an action on a target resource.
   *
   * @returns Success
   *
   * @throws {@link Actions.ExecuteActionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  executeAction(
    request: Actions.ExecuteActionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ExecuteActionResponse, Actions.ExecuteActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/actions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => actionsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: executeActionResponseSchema },
        errorFactory: Actions.ExecuteActionError,
      },
      options,
    );
  }

  /**
   * List Actions
   *
   * @remarks
   * Retrieves a paginated list of actions for a specific target resource.
   *
   * @returns Success
   *
   * @throws {@link Actions.ListActionsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listActions(
    request: Actions.ListActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListActionsResponse, Actions.ListActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/actions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "targetResourceType", value: request.targetResourceType, schema: targetResourceTypeSchema },
          { name: "targetResourceId", value: request.targetResourceId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "resolveToResourceType",
            value: request.resolveToResourceType,
            schema: s.optional(s.lazy(() => resolveToResourceTypeSchema)),
          },
          { name: "resolveToResourceId", value: request.resolveToResourceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listActionsResponseSchema },
        errorFactory: Actions.ListActionsError,
      },
      options,
    );
  }
}

export namespace Actions {
  export type DescribeActionRequest = {
    /** The ID of the action. */
    actionId: string;
  };

  export class DescribeActionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeActionError> = [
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

  export type ExecuteActionRequest = {
    body?: ActionsRequest;
  };

  export class ExecuteActionError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteActionError> = [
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

  export type ListActionsRequest = {
    /** The type of resource. */
    targetResourceType: TargetResourceType;
    /** The ID of the target resource. */
    targetResourceId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
    /** The type of the resolved resource. */
    resolveToResourceType?: ResolveToResourceType;
    /** The ID of the resolved resource. */
    resolveToResourceId?: string;
  };

  export class ListActionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListActionsError> = [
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
