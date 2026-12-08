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
  cancelEnrichmentJobResponseSchema,
  type CancelEnrichmentJobResponse,
} from "../models/cancel-enrichment-job-response.js";
import {
  cancelPipelineExecutionResponseSchema,
  type CancelPipelineExecutionResponse,
} from "../models/cancel-pipeline-execution-response.js";
import { cancelQueryResponseSchema, type CancelQueryResponse } from "../models/cancel-query-response.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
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
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  workspacesPipelinesExecutionsPipelineExecutionIdCancelRequestSchema,
  type WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest,
} from "../models/workspaces-pipelines-executions-pipeline-execution-id-cancel-request.js";
import type { Servers } from "../servers.js";

export class Cancel {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Enrichment Job
   *
   * @remarks
   * Cancels a running or pending enrichment job. This is an idempotent operation—calling it
   * multiple times with the same jobId is safe and returns the current status. Behavior Jobs in
   * PENDING or RUNNING status transition to CANCELLED Jobs in RUNNING state may not be cancellable
   * once they have progressed to certain processing stages Jobs already in terminal states
   * (COMPLETED, FAILED, TIMED_OUT) cannot be cancelled; the operation returns a
   * ConflictingOperationException Cancelling an already-CANCELLED job is a no-op and returns the
   * current status (idempotent behavior) The API responds immediately after recording the
   * cancellation Cleanup of job resources happens asynchronously in the background When to Cancel
   * Cancel a job when: The job is taking longer than expected The job was created with incorrect
   * parameters You no longer need the results Idempotency You can safely retry cancellation
   * requests. Calling CancelEnrichmentJob multiple times for the same job returns the current
   * status without error as long as the job is not in a terminal state other than CANCELLED.
   *
   * @returns Success
   *
   * @throws {@link Cancel.CancelEnrichmentJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelEnrichmentJob(
    request: Cancel.CancelEnrichmentJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelEnrichmentJobResponse, Cancel.CancelEnrichmentJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/enrichment-jobs/{jobId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelEnrichmentJobResponseSchema },
        errorFactory: Cancel.CancelEnrichmentJobError,
      },
      options,
    );
  }

  /**
   * Cancel Pipeline Execution
   *
   * @remarks
   * Cancels a pipeline execution in the specified workspace. If the execution is not in a terminal
   * state (such as NOT_STARTED or RUNNING), it transitions to CANCELLING and asynchronously to
   * CANCELLED. This operation is idempotent: calling it on an execution that is already CANCELLING
   * or CANCELLED returns success with the current state. Calling it on a terminal execution
   * (SUCCEEDED or FAILED) returns a conflict error. You can optionally provide a reason; it is
   * returned in the stateDetails field when you describe the execution.
   *
   * @returns Success
   *
   * @throws {@link Cancel.CancelPipelineExecutionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelPipelineExecution(
    request: Cancel.CancelPipelineExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelPipelineExecutionResponse, Cancel.CancelPipelineExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/workspaces/{workspaceName}/pipelines/{pipelineName}/executions/{pipelineExecutionId}/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "pipelineName", value: request.pipelineName, schema: s.string() },
          { name: "pipelineExecutionId", value: request.pipelineExecutionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => workspacesPipelinesExecutionsPipelineExecutionIdCancelRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: cancelPipelineExecutionResponseSchema },
        errorFactory: Cancel.CancelPipelineExecutionError,
      },
      options,
    );
  }

  /**
   * Cancel Query
   *
   * @remarks
   * Cancels a running query.
   *
   * @returns Success
   *
   * @throws {@link Cancel.CancelQueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelQuery(
    request: Cancel.CancelQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelQueryResponse, Cancel.CancelQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/queries/{queryId}/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "queryId", value: request.queryId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelQueryResponseSchema },
        errorFactory: Cancel.CancelQueryError,
      },
      options,
    );
  }
}

export namespace Cancel {
  export type CancelEnrichmentJobRequest = {
    /** The name of the IoT SiteWise workspace containing the enrichment job to cancel. */
    workspaceName: string;
    /**
     * The unique identifier of the enrichment job to cancel. This is the jobId returned by
     * CreateEnrichmentJob.
     */
    jobId: string;
  };

  export class CancelEnrichmentJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelEnrichmentJobError> = [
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

  export type CancelPipelineExecutionRequest = {
    /** The name of the workspace. */
    workspaceName: string;
    /** The name of the pipeline. */
    pipelineName: string;
    /** The unique identifier of the pipeline execution. */
    pipelineExecutionId: string;
    body?: WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest;
  };

  export class CancelPipelineExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelPipelineExecutionError> = [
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

  export type CancelQueryRequest = {
    /** The name of the workspace associated with the query. */
    workspaceName: string;
    /** The unique identifier for the query execution to cancel. */
    queryId: string;
  };

  export class CancelQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelQueryError> = [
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
