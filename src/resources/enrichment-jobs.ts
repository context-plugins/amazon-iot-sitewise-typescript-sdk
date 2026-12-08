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
  createEnrichmentJobResponseSchema,
  type CreateEnrichmentJobResponse,
} from "../models/create-enrichment-job-response.js";
import {
  describeEnrichmentJobResponseSchema,
  type DescribeEnrichmentJobResponse,
} from "../models/describe-enrichment-job-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import { jobTypeSchema, type JobType } from "../models/job-type.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listEnrichmentJobsResponseSchema,
  type ListEnrichmentJobsResponse,
} from "../models/list-enrichment-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  statusListEnrichmentJobsSchema,
  type StatusListEnrichmentJobs,
} from "../models/status-list-enrichment-jobs.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  workspacesEnrichmentJobsRequestSchema,
  type WorkspacesEnrichmentJobsRequest,
} from "../models/workspaces-enrichment-jobs-request.js";
import type { Servers } from "../servers.js";

export class EnrichmentJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Enrichment Job
   *
   * @remarks
   * Creates an asynchronous enrichment job to analyze time-series sensor data. The operation
   * returns immediately with job details while processing continues in the background. Idempotency
   * Include a clientToken to make the operation idempotent. If you submit the same request with the
   * same token within the idempotency window, you receive the original job details without creating
   * a duplicate. Prerequisites Before creating a job, ensure: The workspace is in ACTIVE state (not
   * being deleted) You have IAM permissions for the workspace, dataset, and time-series resources
   * You have KMS Decrypt permission on the workspace's customer-managed encryption key No duplicate
   * job (same workspace, dataset, property, and job type) is currently running Workflow Submit the
   * job with configuration specifying which video data to analyze and the time range Capture the
   * jobId from the response Use DescribeEnrichmentJob to monitor progress and check job status When
   * status reaches a terminal state (COMPLETED, FAILED, TIMED_OUT, CANCELLED), check results For
   * COMPLETED jobs, query IoT SiteWise for semantic search on video events Error Handling
   * ConflictingOperationException: A duplicate job is already running for the s
   *
   * @returns Success
   *
   * @throws {@link EnrichmentJobs.CreateEnrichmentJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEnrichmentJob(
    request: EnrichmentJobs.CreateEnrichmentJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEnrichmentJobResponse, EnrichmentJobs.CreateEnrichmentJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/enrichment-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesEnrichmentJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEnrichmentJobResponseSchema },
        errorFactory: EnrichmentJobs.CreateEnrichmentJobError,
      },
      options,
    );
  }

  /**
   * Describe Enrichment Job
   *
   * @remarks
   * Retrieves detailed information about a specific enrichment job, including its current status,
   * configuration, and timestamps. Use Cases Monitor job progress by checking status updates with
   * DescribeEnrichmentJob Retrieve the complete job configuration submitted during creation Debug
   * failed jobs by examining the failureMessage field Track job lifecycle with creation, update,
   * completion, and cancellation timestamps Status Monitoring Jobs progress through statuses:
   * PENDING → RUNNING → terminal state Terminal states: COMPLETED: Job finished successfully; query
   * IoT SiteWise for semantic search results FAILED: Job encountered an error; check failureMessage
   * for details TIMED_OUT: Job exceeded maximum processing time CANCELLED: Job was cancelled via
   * CancelEnrichmentJob Response Fields The response includes: Current job status and type Full job
   * configuration as originally submitted Lifecycle timestamps (created, updated, completed,
   * cancelled) Failure details if status is FAILED
   *
   * @returns Success
   *
   * @throws {@link EnrichmentJobs.DescribeEnrichmentJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEnrichmentJob(
    request: EnrichmentJobs.DescribeEnrichmentJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeEnrichmentJobResponse, EnrichmentJobs.DescribeEnrichmentJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/enrichment-jobs/{jobId}"),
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
        success: { kind: "json", schema: describeEnrichmentJobResponseSchema },
        errorFactory: EnrichmentJobs.DescribeEnrichmentJobError,
      },
      options,
    );
  }

  /**
   * List Enrichment Jobs
   *
   * @remarks
   * Lists enrichment jobs within a workspace with optional filtering and pagination. Results are
   * ordered by createdAt timestamp descending (newest first). Filtering Combine filters to narrow
   * results: datasetId: Filter by dataset propertyAlias OR timeSeriesId: Filter by time series
   * (specify one, not both) status: Filter by job status (e.g., RUNNING to find active jobs)
   * jobType: Filter by enrichment type (currently only EVENT_DETECTION) startDate and endDate:
   * Filter by job creation time range Important Constraints You must specify either propertyAlias
   * OR timeSeriesId, but not both Attempting to specify both results in an InvalidRequestException
   * Date filters use ISO 8601 format startDate is exclusive, endDate is inclusive Pagination The
   * operation returns up to maxResults jobs per page (default 50). If more results exist, the
   * response includes a nextToken. Submit this token in a subsequent request to retrieve the next
   * page. Common Use Cases Find all running jobs: Filter by status=RUNNING List recent jobs for a
   * dataset: Filter by datasetId with optional date range Monitor jobs for a specific sensor:
   * Filter by propertyAlias or timeSeriesId Track all event detection jobs: Filter by jobType=EV
   *
   * @returns Success
   *
   * @throws {@link EnrichmentJobs.ListEnrichmentJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEnrichmentJobs(
    request: EnrichmentJobs.ListEnrichmentJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEnrichmentJobsResponse, EnrichmentJobs.ListEnrichmentJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/enrichment-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [
          { name: "datasetId", value: request.datasetId, schema: s.optional(s.string()) },
          { name: "propertyAlias", value: request.propertyAlias, schema: s.optional(s.string()) },
          { name: "timeSeriesId", value: request.timeSeriesId, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListEnrichmentJobsSchema)),
          },
          { name: "jobType", value: request.jobType, schema: s.optional(s.lazy(() => jobTypeSchema)) },
          { name: "startDate", value: request.startDate, schema: s.optional(s.string()) },
          { name: "endDate", value: request.endDate, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnrichmentJobsResponseSchema },
        errorFactory: EnrichmentJobs.ListEnrichmentJobsError,
      },
      options,
    );
  }
}

export namespace EnrichmentJobs {
  export type CreateEnrichmentJobRequest = {
    /** The name of the IoT SiteWise workspace containing the video data to analyze. */
    workspaceName: string;
    body?: WorkspacesEnrichmentJobsRequest;
  };

  export class CreateEnrichmentJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEnrichmentJobError> = [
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

  export type DescribeEnrichmentJobRequest = {
    /** The name of the IoT SiteWise workspace containing the enrichment job. */
    workspaceName: string;
    /**
     * The unique identifier of the enrichment job to retrieve. This is the jobId returned by
     * CreateEnrichmentJob.
     */
    jobId: string;
  };

  export class DescribeEnrichmentJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEnrichmentJobError> = [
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

  export type ListEnrichmentJobsRequest = {
    /** The name of the IoT SiteWise workspace to list enrichment jobs from. */
    workspaceName: string;
    /** Filter jobs by dataset ID. Returns only jobs analyzing data from the specified dataset. */
    datasetId?: string;
    /**
     * Filter by property alias (human-readable sensor name). Specify either propertyAlias or
     * timeSeriesId, but not both. Returns only jobs analyzing the specified property alias.
     */
    propertyAlias?: string;
    /**
     * Filter by time series ID (system identifier). Specify either timeSeriesId or propertyAlias,
     * but not both. Returns only jobs analyzing the specified time series.
     */
    timeSeriesId?: string;
    /**
     * Filter by job status. Returns only jobs in the specified status. Use RUNNING to find active
     * jobs, or FAILED to identify jobs requiring attention.
     */
    status?: StatusListEnrichmentJobs;
    /**
     * Filter by enrichment job type. Currently only EVENT_DETECTION is supported. Use this filter
     * to future-proof queries when additional job types are added.
     */
    jobType?: JobType;
    /**
     * The exclusive start of the date range for filtering jobs by creation time. Jobs created after
     * this timestamp are included. Use ISO 8601 format (e.g., 2024-01-01T00:00:00Z).
     */
    startDate?: string;
    /**
     * The inclusive end of the date range for filtering jobs by creation time. Jobs created on or
     * before this timestamp are included. Use ISO 8601 format (e.g., 2024-01-31T23:59:59Z).
     */
    endDate?: string;
    /**
     * Maximum number of jobs to return per page. Defaults to 50 if not specified. Use smaller
     * values for faster responses, larger values to reduce API calls.
     */
    maxResults?: number;
    /**
     * Pagination token from a previous ListEnrichmentJobs response. Include this token to retrieve
     * the next page of results. Omit for the first request.
     */
    nextToken?: string;
  };

  export class ListEnrichmentJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnrichmentJobsError> = [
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
