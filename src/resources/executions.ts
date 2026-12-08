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
  describeExecutionResponseSchema,
  type DescribeExecutionResponse,
} from "../models/describe-execution-response.js";
import {
  describePipelineExecutionResponseSchema,
  type DescribePipelineExecutionResponse,
} from "../models/describe-pipeline-execution-response.js";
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
  listExecutionsResponseSchema,
  type ListExecutionsResponse,
} from "../models/list-executions-response.js";
import {
  listPipelineExecutionsResponseSchema,
  type ListPipelineExecutionsResponse,
} from "../models/list-pipeline-executions-response.js";
import {
  resolveToResourceTypeSchema,
  type ResolveToResourceType,
} from "../models/resolve-to-resource-type.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startPipelineExecutionResponseSchema,
  type StartPipelineExecutionResponse,
} from "../models/start-pipeline-execution-response.js";
import {
  stateListPipelineExecutionsSchema,
  type StateListPipelineExecutions,
} from "../models/state-list-pipeline-executions.js";
import { targetResourceTypeSchema, type TargetResourceType } from "../models/target-resource-type.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  workspacesPipelinesExecutionsRequestSchema,
  type WorkspacesPipelinesExecutionsRequest,
} from "../models/workspaces-pipelines-executions-request.js";
import type { Servers } from "../servers.js";

export class Executions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Execution
   *
   * @remarks
   * Retrieves information about the execution.
   *
   * @returns Success
   *
   * @throws {@link Executions.DescribeExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeExecution(
    request: Executions.DescribeExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeExecutionResponse, Executions.DescribeExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/executions/{executionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "executionId", value: request.executionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeExecutionResponseSchema },
        errorFactory: Executions.DescribeExecutionError,
      },
      options,
    );
  }

  /**
   * Describe Pipeline Execution
   *
   * @remarks
   * Retrieves detailed information about a specific pipeline execution, including the overall
   * execution status and the status of each individual compute node. Use this operation to monitor
   * execution progress and inspect per-node results, environment variables, and error details.
   *
   * @returns Success
   *
   * @throws {@link Executions.DescribePipelineExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePipelineExecution(
    request: Executions.DescribePipelineExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribePipelineExecutionResponse, Executions.DescribePipelineExecutionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/workspaces/{workspaceName}/pipelines/{pipelineName}/executions/{pipelineExecutionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "pipelineName", value: request.pipelineName, schema: s.string() },
          { name: "pipelineExecutionId", value: request.pipelineExecutionId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePipelineExecutionResponseSchema },
        errorFactory: Executions.DescribePipelineExecutionError,
      },
      options,
    );
  }

  /**
   * List Executions
   *
   * @remarks
   * Retrieves a paginated list of summaries of all executions.
   *
   * @returns Success
   *
   * @throws {@link Executions.ListExecutionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listExecutions(
    request: Executions.ListExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListExecutionsResponse, Executions.ListExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/executions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "targetResourceType", value: request.targetResourceType, schema: targetResourceTypeSchema },
          { name: "targetResourceId", value: request.targetResourceId, schema: s.string() },
          {
            name: "resolveToResourceType",
            value: request.resolveToResourceType,
            schema: s.optional(s.lazy(() => resolveToResourceTypeSchema)),
          },
          { name: "resolveToResourceId", value: request.resolveToResourceId, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "actionType", value: request.actionType, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listExecutionsResponseSchema },
        errorFactory: Executions.ListExecutionsError,
      },
      options,
    );
  }

  /**
   * List Pipeline Executions
   *
   * @remarks
   * Lists pipeline executions for a specific pipeline in a workspace. Supports filtering by state
   * and time range. State can be combined with either startTime or endTime filters. Time range
   * filters are grouped: use startTime filters (startTimeAfter, startTimeBefore) or endTime filters
   * (endTimeAfter, endTimeBefore), but not both. Combining startTime and endTime filters returns an
   * InvalidRequestException. Note: endTime filters only return executions in terminal states, as
   * in-progress executions have no endTime.
   *
   * @returns Success
   *
   * @throws {@link Executions.ListPipelineExecutionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelineExecutions(
    request: Executions.ListPipelineExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPipelineExecutionsResponse, Executions.ListPipelineExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/pipelines/{pipelineName}/executions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "pipelineName", value: request.pipelineName, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "state",
            value: request.state,
            schema: s.optional(s.lazy(() => stateListPipelineExecutionsSchema)),
          },
          { name: "startTimeAfter", value: request.startTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "startTimeBefore", value: request.startTimeBefore, schema: s.optional(s.dateTime()) },
          { name: "endTimeAfter", value: request.endTimeAfter, schema: s.optional(s.dateTime()) },
          { name: "endTimeBefore", value: request.endTimeBefore, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPipelineExecutionsResponseSchema },
        errorFactory: Executions.ListPipelineExecutionsError,
      },
      options,
    );
  }

  /**
   * Start Pipeline Execution
   *
   * @remarks
   * Starts execution of a pipeline in the specified workspace. Each compute node runs according to
   * the DAG dependency order defined in the pipeline. Nodes without dependencies start immediately,
   * while dependent nodes wait for all upstream nodes to complete successfully. You can provide
   * runtime environment variable overrides that take the highest priority in the environment
   * variable hierarchy, without modifying the pipeline definition.
   *
   * @returns Success
   *
   * @throws {@link Executions.StartPipelineExecutionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startPipelineExecution(
    request: Executions.StartPipelineExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartPipelineExecutionResponse, Executions.StartPipelineExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/pipelines/{pipelineName}/executions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "pipelineName", value: request.pipelineName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesPipelinesExecutionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startPipelineExecutionResponseSchema },
        errorFactory: Executions.StartPipelineExecutionError,
      },
      options,
    );
  }
}

export namespace Executions {
  export type DescribeExecutionRequest = {
    /** The ID of the execution. */
    executionId: string;
  };

  export class DescribeExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeExecutionError> = [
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

  export type DescribePipelineExecutionRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the pipeline. */
    pipelineName: string;
    /** The unique identifier of the pipeline execution. */
    pipelineExecutionId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of compute nodes to return per request. This is an upper bound; the actual
     * number of results may be less. Default: 50.
     */
    maxResults?: number;
  };

  export class DescribePipelineExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePipelineExecutionError> = [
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

  export type ListExecutionsRequest = {
    /** The type of the target resource. */
    targetResourceType: TargetResourceType;
    /** The ID of the target resource. */
    targetResourceId: string;
    /** The type of the resolved resource. */
    resolveToResourceType?: ResolveToResourceType;
    /** The ID of the resolved resource. */
    resolveToResourceId?: string;
    /** The token used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results returned for each paginated request. */
    maxResults?: number;
    /** The type of action exectued. */
    actionType?: string;
  };

  export class ListExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExecutionsError> = [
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

  export type ListPipelineExecutionsRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the pipeline. */
    pipelineName: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return per request. This is an upper bound; the actual
     * number of results may be less. Default: 50.
     */
    maxResults?: number;
    /** Filter by execution state. If not specified, executions in all states are returned. */
    state?: StateListPipelineExecutions;
    /**
     * Inclusive lower bound on execution start time (ISO-8601). Only executions with startTime
     * &gt;= startTimeAfter are returned. Cannot be combined with endTimeAfter or endTimeBefore.
     */
    startTimeAfter?: Date;
    /**
     * Exclusive upper bound on execution start time (ISO-8601). Only executions with startTime &lt;
     * startTimeBefore are returned. Cannot be combined with endTimeAfter or endTimeBefore.
     */
    startTimeBefore?: Date;
    /**
     * Inclusive lower bound on execution end time (ISO-8601). Only executions with endTime &gt;=
     * endTimeAfter are returned. Cannot be combined with startTimeAfter or startTimeBefore. Only
     * matches executions in terminal states.
     */
    endTimeAfter?: Date;
    /**
     * Exclusive upper bound on execution end time (ISO-8601). Only executions with endTime &lt;
     * endTimeBefore are returned. Cannot be combined with startTimeAfter or startTimeBefore. Only
     * matches executions in terminal states.
     */
    endTimeBefore?: Date;
  };

  export class ListPipelineExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelineExecutionsError> = [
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

  export type StartPipelineExecutionRequest = {
    /** The name of the workspace containing the pipeline. */
    workspaceName: string;
    /** The name of the pipeline to execute. */
    pipelineName: string;
    body?: WorkspacesPipelinesExecutionsRequest;
  };

  export class StartPipelineExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartPipelineExecutionError> = [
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
