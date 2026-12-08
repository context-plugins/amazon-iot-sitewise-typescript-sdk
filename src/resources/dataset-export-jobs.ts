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
  createDatasetExportJobResponseSchema,
  type CreateDatasetExportJobResponse,
} from "../models/create-dataset-export-job-response.js";
import {
  describeDatasetExportJobResponseSchema,
  type DescribeDatasetExportJobResponse,
} from "../models/describe-dataset-export-job-response.js";
import {
  filterAwsIoTSiteWiseDatasetExportJobsApiSchema,
  type FilterAwsIoTSiteWiseDatasetExportJobsApi,
} from "../models/filter-aws-io-tsite-wise-dataset-export-jobs-api.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listDatasetExportJobsResponseSchema,
  type ListDatasetExportJobsResponse,
} from "../models/list-dataset-export-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  workspacesDatasetExportJobsRequestSchema,
  type WorkspacesDatasetExportJobsRequest,
} from "../models/workspaces-dataset-export-jobs-request.js";
import type { Servers } from "../servers.js";

export class DatasetExportJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dataset Export Job
   *
   * @remarks
   * Starts an asynchronous job that exports dataset and time-series data from a workspace to Amazon
   * S3. The operation returns a jobId immediately; poll DescribeDatasetExportJob to track progress
   * and ListDatasetExportJobs to enumerate a workspace's jobs.
   *
   * @returns Success
   *
   * @throws {@link DatasetExportJobs.CreateDatasetExportJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDatasetExportJob(
    request: DatasetExportJobs.CreateDatasetExportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDatasetExportJobResponse, DatasetExportJobs.CreateDatasetExportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/dataset-export-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesDatasetExportJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDatasetExportJobResponseSchema },
        errorFactory: DatasetExportJobs.CreateDatasetExportJobError,
      },
      options,
    );
  }

  /**
   * Describe Dataset Export Job
   *
   * @remarks
   * Retrieves information about a dataset export job.
   *
   * @returns Success
   *
   * @throws {@link DatasetExportJobs.DescribeDatasetExportJobError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDatasetExportJob(
    request: DatasetExportJobs.DescribeDatasetExportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDatasetExportJobResponse, DatasetExportJobs.DescribeDatasetExportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/dataset-export-jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDatasetExportJobResponseSchema },
        errorFactory: DatasetExportJobs.DescribeDatasetExportJobError,
      },
      options,
    );
  }

  /**
   * List Dataset Export Jobs
   *
   * @remarks
   * Retrieves a paginated list of dataset export jobs for a workspace.
   *
   * @returns Success
   *
   * @throws {@link DatasetExportJobs.ListDatasetExportJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasetExportJobs(
    request: DatasetExportJobs.ListDatasetExportJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDatasetExportJobsResponse, DatasetExportJobs.ListDatasetExportJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/dataset-export-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [
          {
            name: "filter",
            value: request.filter,
            schema: s.optional(s.lazy(() => filterAwsIoTSiteWiseDatasetExportJobsApiSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetExportJobsResponseSchema },
        errorFactory: DatasetExportJobs.ListDatasetExportJobsError,
      },
      options,
    );
  }
}

export namespace DatasetExportJobs {
  export type CreateDatasetExportJobRequest = {
    /** The name of the workspace in which to create the dataset export job. */
    workspaceName: string;
    body?: WorkspacesDatasetExportJobsRequest;
  };

  export class CreateDatasetExportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatasetExportJobError> = [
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

  export type DescribeDatasetExportJobRequest = {
    /** The name of the workspace that contains the dataset export job. */
    workspaceName: string;
    /** The unique identifier for the dataset export job. */
    jobId: string;
  };

  export class DescribeDatasetExportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDatasetExportJobError> = [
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

  export type ListDatasetExportJobsRequest = {
    /** The name of the workspace whose dataset export jobs should be listed. */
    workspaceName: string;
    /**
     * The optional filter that returns only jobs matching the given filter value. Defaults to ALL.
     */
    filter?: FilterAwsIoTSiteWiseDatasetExportJobsApi;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListDatasetExportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetExportJobsError> = [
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
}
