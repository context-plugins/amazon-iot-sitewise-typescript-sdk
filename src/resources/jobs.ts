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
import {
  createBulkImportJobResponseSchema,
  type CreateBulkImportJobResponse,
} from "../models/create-bulk-import-job-response.js";
import {
  describeBulkImportJobResponseSchema,
  type DescribeBulkImportJobResponse,
} from "../models/describe-bulk-import-job-response.js";
import {
  filterAwsIoTSiteWiseJobsApiSchema,
  type FilterAwsIoTSiteWiseJobsApi,
} from "../models/filter-aws-io-tsite-wise-jobs-api.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { jobsRequestSchema, type JobsRequest } from "../models/jobs-request.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listBulkImportJobsResponseSchema,
  type ListBulkImportJobsResponse,
} from "../models/list-bulk-import-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Bulk Import Job
   *
   * @remarks
   * Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see Create a
   * bulk import job (CLI) in the Amazon Simple Storage Service User Guide. Before you create a bulk
   * import job that ingests data into time series outside of a workspace, you must enable IoT
   * SiteWise warm tier or IoT SiteWise cold tier. For more information about how to configure
   * storage settings, see PutStorageConfiguration. This requirement doesn't apply to bulk import
   * jobs that ingest data into a session dataset in a workspace (jobs that specify a workspaceName
   * and datasetId). Those jobs don't use IoT SiteWise warm or cold tier storage. Bulk import is
   * designed to store historical data to IoT SiteWise. Newly ingested data in the hot tier triggers
   * notifications and computations. After data moves from the hot tier to the warm or cold tier
   * based on retention settings, it does not trigger computations or notifications. Data older than
   * 7 days does not trigger computations or notifications.
   *
   * @returns Success
   *
   * @throws {@link Jobs.CreateBulkImportJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBulkImportJob(
    request: Jobs.CreateBulkImportJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateBulkImportJobResponse, Jobs.CreateBulkImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => jobsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createBulkImportJobResponseSchema },
        errorFactory: Jobs.CreateBulkImportJobError,
      },
      options,
    );
  }

  /**
   * Describe Bulk Import Job
   *
   * @remarks
   * Retrieves information about a bulk import job request. For more information, see Describe a
   * bulk import job (CLI) in the Amazon Simple Storage Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DescribeBulkImportJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeBulkImportJob(
    request: Jobs.DescribeBulkImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeBulkImportJobResponse, Jobs.DescribeBulkImportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "jobId", value: request.jobId, schema: s.string() }],
        query: [{ name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeBulkImportJobResponseSchema },
        errorFactory: Jobs.DescribeBulkImportJobError,
      },
      options,
    );
  }

  /**
   * List Bulk Import Jobs
   *
   * @remarks
   * Retrieves a paginated list of bulk import job requests. For more information, see List bulk
   * import jobs (CLI) in the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListBulkImportJobsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBulkImportJobs(
    request: Jobs.ListBulkImportJobsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListBulkImportJobsResponse, Jobs.ListBulkImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "filter",
            value: request.filter,
            schema: s.optional(s.lazy(() => filterAwsIoTSiteWiseJobsApiSchema)),
          },
          { name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBulkImportJobsResponseSchema },
        errorFactory: Jobs.ListBulkImportJobsError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type CreateBulkImportJobRequest = {
    body?: JobsRequest;
  };

  export class CreateBulkImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBulkImportJobError> = [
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

  export type DescribeBulkImportJobRequest = {
    /** The ID of the job. */
    jobId: string;
    /** The name of the workspace. */
    workspaceName?: string;
  };

  export class DescribeBulkImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBulkImportJobError> = [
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

  export type ListBulkImportJobsRequest = {
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
    /** You can use a filter to select the bulk import jobs that you want to retrieve. */
    filter?: FilterAwsIoTSiteWiseJobsApi;
    /** The name of the workspace. */
    workspaceName?: string;
  };

  export class ListBulkImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBulkImportJobsError> = [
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
