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
  createWorkspaceResponseSchema,
  type CreateWorkspaceResponse,
} from "../models/create-workspace-response.js";
import {
  deleteWorkspaceResponseSchema,
  type DeleteWorkspaceResponse,
} from "../models/delete-workspace-response.js";
import {
  describeWorkspaceResponseSchema,
  type DescribeWorkspaceResponse,
} from "../models/describe-workspace-response.js";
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
  listWorkspacesResponseSchema,
  type ListWorkspacesResponse,
} from "../models/list-workspaces-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateWorkspaceResponseSchema,
  type UpdateWorkspaceResponse,
} from "../models/update-workspace-response.js";
import {
  workspacesRequestUpdateWorkspaceSchema,
  type WorkspacesRequestUpdateWorkspace,
} from "../models/workspaces-request-update-workspace.js";
import { workspacesRequestSchema, type WorkspacesRequest } from "../models/workspaces-request.js";
import type { Servers } from "../servers.js";

export class Workspaces {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Workspace
   *
   * @remarks
   * Creates a workspace in IoT SiteWise. A workspace isolates its resources, such as datasets, time
   * series, pipelines, and tasks, and their data from other workspaces, and has its own quotas and
   * throttling limits. You must specify an encryption configuration when you create a workspace.
   * The operation returns immediately with the workspace in the CREATING state. Provisioning
   * completes asynchronously, after which the workspace state is ACTIVE, or FAILED if provisioning
   * doesn't complete.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.CreateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorkspace(
    request: Workspaces.CreateWorkspaceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateWorkspaceResponse, Workspaces.CreateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkspaceResponseSchema },
        errorFactory: Workspaces.CreateWorkspaceError,
      },
      options,
    );
  }

  /**
   * Delete Workspace
   *
   * @remarks
   * Deletes a workspace. Before you delete a workspace, you must delete all resources contained in
   * or associated with the workspace, such as datasets, time series, pipelines, and tasks.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DeleteWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorkspace(
    request: Workspaces.DeleteWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteWorkspaceResponseSchema },
        errorFactory: Workspaces.DeleteWorkspaceError,
      },
      options,
    );
  }

  /**
   * Describe Workspace
   *
   * @remarks
   * Retrieves information about a workspace.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.DescribeWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeWorkspace(
    request: Workspaces.DescribeWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeWorkspaceResponse, Workspaces.DescribeWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeWorkspaceResponseSchema },
        errorFactory: Workspaces.DescribeWorkspaceError,
      },
      options,
    );
  }

  /**
   * List Workspaces
   *
   * @remarks
   * Retrieves a paginated list of workspaces. Use the nextToken parameter to retrieve additional
   * results.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.ListWorkspacesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkspaces(
    request: Workspaces.ListWorkspacesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListWorkspacesResponse, Workspaces.ListWorkspacesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces"),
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
        success: { kind: "json", schema: listWorkspacesResponseSchema },
        errorFactory: Workspaces.ListWorkspacesError,
      },
      options,
    );
  }

  /**
   * Update Workspace
   *
   * @remarks
   * Updates a workspace. You can update only workspaces in the ACTIVE or FAILED state. Fields that
   * you omit from the request are left unchanged. To recover a workspace in the FAILED state, call
   * this operation and supply its encryption configuration again.
   *
   * @returns Success
   *
   * @throws {@link Workspaces.UpdateWorkspaceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkspace(
    request: Workspaces.UpdateWorkspaceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesRequestUpdateWorkspaceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateWorkspaceResponseSchema },
        errorFactory: Workspaces.UpdateWorkspaceError,
      },
      options,
    );
  }
}

export namespace Workspaces {
  export type CreateWorkspaceRequest = {
    body?: WorkspacesRequest;
  };

  export class CreateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkspaceError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteWorkspaceRequest = {
    /** The name of the workspace to delete. */
    workspaceName: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure that the request is
     * idempotent. If you retry a request that completed successfully using the same client token,
     * the retry succeeds without performing any further actions.
     */
    clientToken?: string;
  };

  export class DeleteWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkspaceError> = [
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

  export type DescribeWorkspaceRequest = {
    /** The name of the workspace. */
    workspaceName: string;
  };

  export class DescribeWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeWorkspaceError> = [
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

  export type ListWorkspacesRequest = {
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50. */
    maxResults?: number;
  };

  export class ListWorkspacesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkspacesError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateWorkspaceRequest = {
    /** The name of the workspace to update. */
    workspaceName: string;
    body?: WorkspacesRequestUpdateWorkspace;
  };

  export class UpdateWorkspaceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkspaceError> = [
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
