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
  createPipelineResponseSchema,
  type CreatePipelineResponse,
} from "../models/create-pipeline-response.js";
import {
  deletePipelineResponseSchema,
  type DeletePipelineResponse,
} from "../models/delete-pipeline-response.js";
import {
  describePipelineResponseSchema,
  type DescribePipelineResponse,
} from "../models/describe-pipeline-response.js";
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
  listPipelinesResponseSchema,
  type ListPipelinesResponse,
} from "../models/list-pipelines-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updatePipelineResponseSchema,
  type UpdatePipelineResponse,
} from "../models/update-pipeline-response.js";
import {
  workspacesPipelinesRequestUpdatePipelineSchema,
  type WorkspacesPipelinesRequestUpdatePipeline,
} from "../models/workspaces-pipelines-request-update-pipeline.js";
import {
  workspacesPipelinesRequestSchema,
  type WorkspacesPipelinesRequest,
} from "../models/workspaces-pipelines-request.js";
import type { Servers } from "../servers.js";

export class Pipelines {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Pipeline
   *
   * @remarks
   * Creates a new pipeline in the specified workspace. A pipeline defines a directed acyclic graph
   * (DAG) of compute nodes, where each node references a task and can declare dependencies on other
   * nodes. Cyclic dependencies are not allowed. Nodes without dependencies run in parallel, while
   * nodes with dependencies wait for all upstream nodes to complete successfully before starting.
   * You can set environment variables at the pipeline level that are shared across all compute
   * nodes, and override them at the individual compute node level.
   *
   * @returns Success
   *
   * @throws {@link Pipelines.CreatePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPipeline(
    request: Pipelines.CreatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePipelineResponse, Pipelines.CreatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/pipelines"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesPipelinesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPipelineResponseSchema },
        errorFactory: Pipelines.CreatePipelineError,
      },
      options,
    );
  }

  /**
   * Delete Pipeline
   *
   * @remarks
   * Deletes a pipeline from the specified workspace. A pipeline cannot be deleted if it has any
   * active executions. Wait for all executions to complete before attempting to delete the
   * pipeline, or use CancelPipelineExecution to stop a running execution.
   *
   * @returns Success
   *
   * @throws {@link Pipelines.DeletePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePipeline(
    request: Pipelines.DeletePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePipelineResponse, Pipelines.DeletePipelineError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/pipelines/{pipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "pipelineName", value: request.pipelineName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePipelineResponseSchema },
        errorFactory: Pipelines.DeletePipelineError,
      },
      options,
    );
  }

  /**
   * Describe Pipeline
   *
   * @remarks
   * Retrieves detailed information about a specific pipeline in a workspace.
   *
   * @returns Success
   *
   * @throws {@link Pipelines.DescribePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePipeline(
    request: Pipelines.DescribePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribePipelineResponse, Pipelines.DescribePipelineError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/pipelines/{pipelineName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "pipelineName", value: request.pipelineName, schema: s.string() },
        ],
        query: [{ name: "version", value: request.version, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePipelineResponseSchema },
        errorFactory: Pipelines.DescribePipelineError,
      },
      options,
    );
  }

  /**
   * List Pipelines
   *
   * @remarks
   * Lists pipelines in a workspace. To get complete details about a pipeline, use DescribePipeline.
   *
   * @returns Success
   *
   * @throws {@link Pipelines.ListPipelinesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelines(
    request: Pipelines.ListPipelinesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPipelinesResponse, Pipelines.ListPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/pipelines"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPipelinesResponseSchema },
        errorFactory: Pipelines.ListPipelinesError,
      },
      options,
    );
  }

  /**
   * Update Pipeline
   *
   * @remarks
   * Updates an existing pipeline in the specified workspace. Only the fields provided in the
   * request are updated; fields not included in the request are preserved unchanged. You can update
   * the pipeline description, environment variables, and the list of compute nodes independently.
   *
   * @returns Success
   *
   * @throws {@link Pipelines.UpdatePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePipeline(
    request: Pipelines.UpdatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePipelineResponse, Pipelines.UpdatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/pipelines/{pipelineName}"),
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
          schema: s.optional(s.lazy(() => workspacesPipelinesRequestUpdatePipelineSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePipelineResponseSchema },
        errorFactory: Pipelines.UpdatePipelineError,
      },
      options,
    );
  }
}

export namespace Pipelines {
  export type CreatePipelineRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    body?: WorkspacesPipelinesRequest;
  };

  export class CreatePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePipelineError> = [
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

  export type DeletePipelineRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the pipeline to delete. */
    pipelineName: string;
  };

  export class DeletePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePipelineError> = [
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

  export type DescribePipelineRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the pipeline. */
    pipelineName: string;
    /**
     * The version number of the pipeline to retrieve. If not specified, returns the latest version.
     */
    version?: string;
  };

  export class DescribePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePipelineError> = [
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

  export type ListPipelinesRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50. */
    maxResults?: number;
  };

  export class ListPipelinesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelinesError> = [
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

  export type UpdatePipelineRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the pipeline to update. */
    pipelineName: string;
    body?: WorkspacesPipelinesRequestUpdatePipeline;
  };

  export class UpdatePipelineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePipelineError> = [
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
