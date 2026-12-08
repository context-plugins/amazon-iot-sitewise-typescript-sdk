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
import { createTaskResponseSchema, type CreateTaskResponse } from "../models/create-task-response.js";
import { deleteTaskResponseSchema, type DeleteTaskResponse } from "../models/delete-task-response.js";
import { describeTaskResponseSchema, type DescribeTaskResponse } from "../models/describe-task-response.js";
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
import { listTasksResponseSchema, type ListTasksResponse } from "../models/list-tasks-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateTaskResponseSchema, type UpdateTaskResponse } from "../models/update-task-response.js";
import {
  workspacesTasksRequestUpdateTaskSchema,
  type WorkspacesTasksRequestUpdateTask,
} from "../models/workspaces-tasks-request-update-task.js";
import {
  workspacesTasksRequestSchema,
  type WorkspacesTasksRequest,
} from "../models/workspaces-tasks-request.js";
import type { Servers } from "../servers.js";

export class Tasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Task
   *
   * @remarks
   * Creates a new task in the specified workspace. A task defines a reusable containerized compute
   * workload that can be referenced by one or more pipeline compute nodes. Specify a
   * containerTaskConfiguration for custom container workloads with configurable ECR image,
   * processing type, processing unit, and environment variables.
   *
   * @returns Success
   *
   * @throws {@link Tasks.CreateTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTask(
    request: Tasks.CreateTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateTaskResponse, Tasks.CreateTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/tasks"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesTasksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTaskResponseSchema },
        errorFactory: Tasks.CreateTaskError,
      },
      options,
    );
  }

  /**
   * Delete Task
   *
   * @remarks
   * Deletes a task from the specified workspace. A task cannot be deleted if it is currently
   * referenced by any existing pipeline. Remove the task from all pipelines before attempting to
   * delete it.
   *
   * @returns Success
   *
   * @throws {@link Tasks.DeleteTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTask(
    request: Tasks.DeleteTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteTaskResponse, Tasks.DeleteTaskError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/tasks/{taskName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "taskName", value: request.taskName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteTaskResponseSchema },
        errorFactory: Tasks.DeleteTaskError,
      },
      options,
    );
  }

  /**
   * Describe Task
   *
   * @remarks
   * Retrieves detailed information about a specific task in a workspace.
   *
   * @returns Success
   *
   * @throws {@link Tasks.DescribeTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTask(
    request: Tasks.DescribeTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeTaskResponse, Tasks.DescribeTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/tasks/{taskName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "taskName", value: request.taskName, schema: s.string() },
        ],
        query: [{ name: "version", value: request.version, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeTaskResponseSchema },
        errorFactory: Tasks.DescribeTaskError,
      },
      options,
    );
  }

  /**
   * List Tasks
   *
   * @remarks
   * Lists tasks in a workspace. To get complete details about a task, use DescribeTask.
   *
   * @returns Success
   *
   * @throws {@link Tasks.ListTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTasks(
    request: Tasks.ListTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTasksResponse, Tasks.ListTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/tasks"),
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
        success: { kind: "json", schema: listTasksResponseSchema },
        errorFactory: Tasks.ListTasksError,
      },
      options,
    );
  }

  /**
   * Update Task
   *
   * @remarks
   * Updates an existing task in the specified workspace. Only the fields provided in the request
   * are updated; fields not included in the request are preserved unchanged.
   *
   * @returns Success
   *
   * @throws {@link Tasks.UpdateTaskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTask(
    request: Tasks.UpdateTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateTaskResponse, Tasks.UpdateTaskError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/tasks/{taskName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "taskName", value: request.taskName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesTasksRequestUpdateTaskSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateTaskResponseSchema },
        errorFactory: Tasks.UpdateTaskError,
      },
      options,
    );
  }
}

export namespace Tasks {
  export type CreateTaskRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    body?: WorkspacesTasksRequest;
  };

  export class CreateTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTaskError> = [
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

  export type DeleteTaskRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the task to delete. */
    taskName: string;
  };

  export class DeleteTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTaskError> = [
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

  export type DescribeTaskRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the task. */
    taskName: string;
    /** The version number of the task to retrieve. If not specified, returns the latest version. */
    version?: string;
  };

  export class DescribeTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTaskError> = [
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

  export type ListTasksRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50. */
    maxResults?: number;
  };

  export class ListTasksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTasksError> = [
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

  export type UpdateTaskRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the task to update. */
    taskName: string;
    body?: WorkspacesTasksRequestUpdateTask;
  };

  export class UpdateTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTaskError> = [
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
