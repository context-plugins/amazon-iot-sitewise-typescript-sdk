import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  batchAssociateProjectAssetsResponseSchema,
  type BatchAssociateProjectAssetsResponse,
} from "../models/batch-associate-project-assets-response.js";
import {
  batchDisassociateProjectAssetsResponseSchema,
  type BatchDisassociateProjectAssetsResponse,
} from "../models/batch-disassociate-project-assets-response.js";
import {
  createProjectResponseSchema,
  type CreateProjectResponse,
} from "../models/create-project-response.js";
import {
  describeProjectResponseSchema,
  type DescribeProjectResponse,
} from "../models/describe-project-response.js";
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
  listProjectAssetsResponseSchema,
  type ListProjectAssetsResponse,
} from "../models/list-project-assets-response.js";
import { listProjectsResponseSchema, type ListProjectsResponse } from "../models/list-projects-response.js";
import {
  projectsAssetsAssociateRequestSchema,
  type ProjectsAssetsAssociateRequest,
} from "../models/projects-assets-associate-request.js";
import {
  projectsAssetsDisassociateRequestSchema,
  type ProjectsAssetsDisassociateRequest,
} from "../models/projects-assets-disassociate-request.js";
import {
  projectsRequestUpdateProjectSchema,
  type ProjectsRequestUpdateProject,
} from "../models/projects-request-update-project.js";
import { projectsRequestSchema, type ProjectsRequest } from "../models/projects-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Projects {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Associate Project Assets
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Associates a group (batch) of assets with an IoT SiteWise
   * Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Projects.BatchAssociateProjectAssets2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateProjectAssets2(
    request: Projects.BatchAssociateProjectAssets2Request,
    options?: RequestOptions,
  ): ApiPromise<BatchAssociateProjectAssetsResponse, Projects.BatchAssociateProjectAssets2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/projects/{projectId}/assets/associate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsAssetsAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateProjectAssetsResponseSchema },
        errorFactory: Projects.BatchAssociateProjectAssets2Error,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Project Assets
   *
   * @remarks
   * Disassociates a group (batch) of assets from an IoT SiteWise Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Projects.BatchDisassociateProjectAssets2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateProjectAssets2(
    request: Projects.BatchDisassociateProjectAssets2Request,
    options?: RequestOptions,
  ): ApiPromise<BatchDisassociateProjectAssetsResponse, Projects.BatchDisassociateProjectAssets2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/projects/{projectId}/assets/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsAssetsDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateProjectAssetsResponseSchema },
        errorFactory: Projects.BatchDisassociateProjectAssets2Error,
      },
      options,
    );
  }

  /**
   * Create Project
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Creates a project in the specified portal. Make sure that
   * the project name and description don't contain confidential information.
   *
   * @returns Success
   *
   * @throws {@link Projects.CreateProjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProject(
    request: Projects.CreateProjectRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateProjectResponse, Projects.CreateProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/projects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => projectsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createProjectResponseSchema },
        errorFactory: Projects.CreateProjectError,
      },
      options,
    );
  }

  /**
   * Delete Project
   *
   * @remarks
   * Deletes a project from IoT SiteWise Monitor.
   *
   * @returns Success
   *
   * @throws {@link Projects.DeleteProjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProject(
    request: Projects.DeleteProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Projects.DeleteProjectError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/projects/{projectId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Projects.DeleteProjectError,
      },
      options,
    );
  }

  /**
   * Describe Project
   *
   * @remarks
   * Retrieves information about a project.
   *
   * @returns Success
   *
   * @throws {@link Projects.DescribeProjectError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProject(
    request: Projects.DescribeProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeProjectResponse, Projects.DescribeProjectError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/projects/{projectId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeProjectResponseSchema },
        errorFactory: Projects.DescribeProjectError,
      },
      options,
    );
  }

  /**
   * List Project Assets
   *
   * @remarks
   * Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Projects.ListProjectAssets2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProjectAssets2(
    request: Projects.ListProjectAssets2Request,
    options?: RequestOptions,
  ): ApiPromise<ListProjectAssetsResponse, Projects.ListProjectAssets2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/projects/{projectId}/assets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProjectAssetsResponseSchema },
        errorFactory: Projects.ListProjectAssets2Error,
      },
      options,
    );
  }

  /**
   * List Projects
   *
   * @remarks
   * Retrieves a paginated list of projects for an IoT SiteWise Monitor portal.
   *
   * @returns Success
   *
   * @throws {@link Projects.ListProjectsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProjects(
    request: Projects.ListProjectsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProjectsResponse, Projects.ListProjectsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/projects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "portalId", value: request.portalId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProjectsResponseSchema },
        errorFactory: Projects.ListProjectsError,
      },
      options,
    );
  }

  /**
   * Update Project
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Updates an IoT SiteWise Monitor project.
   *
   * @returns Success
   *
   * @throws {@link Projects.UpdateProjectError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProject(
    request: Projects.UpdateProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Projects.UpdateProjectError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/projects/{projectId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "projectId", value: request.projectId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => projectsRequestUpdateProjectSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Projects.UpdateProjectError,
      },
      options,
    );
  }
}

export namespace Projects {
  export type BatchAssociateProjectAssets2Request = {
    /** The ID of the project to which to associate the assets. */
    projectId: string;
    body?: ProjectsAssetsAssociateRequest;
  };

  export class BatchAssociateProjectAssets2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateProjectAssets2Error> = [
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

  export type BatchDisassociateProjectAssets2Request = {
    /** The ID of the project from which to disassociate the assets. */
    projectId: string;
    body?: ProjectsAssetsDisassociateRequest;
  };

  export class BatchDisassociateProjectAssets2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateProjectAssets2Error> = [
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

  export type CreateProjectRequest = {
    body?: ProjectsRequest;
  };

  export class CreateProjectError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProjectError> = [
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

  export type DeleteProjectRequest = {
    /** The ID of the project. */
    projectId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeleteProjectError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProjectError> = [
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

  export type DescribeProjectRequest = {
    /** The ID of the project. */
    projectId: string;
  };

  export class DescribeProjectError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeProjectError> = [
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

  export type ListProjectAssets2Request = {
    /** The ID of the project. */
    projectId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListProjectAssets2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProjectAssets2Error> = [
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

  export type ListProjectsRequest = {
    /** The ID of the portal. */
    portalId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListProjectsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProjectsError> = [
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

  export type UpdateProjectRequest = {
    /** The ID of the project to update. */
    projectId: string;
    body?: ProjectsRequestUpdateProject;
  };

  export class UpdateProjectError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProjectError> = [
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
