import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  batchAssociateDataSegmentsToDatasetResponseSchema,
  type BatchAssociateDataSegmentsToDatasetResponse,
} from "../models/batch-associate-data-segments-to-dataset-response.js";
import {
  batchDeleteDatasetDataSegmentsResponseSchema,
  type BatchDeleteDatasetDataSegmentsResponse,
} from "../models/batch-delete-dataset-data-segments-response.js";
import {
  batchDisassociateDataSegmentsFromDatasetResponseSchema,
  type BatchDisassociateDataSegmentsFromDatasetResponse,
} from "../models/batch-disassociate-data-segments-from-dataset-response.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  datasetsDataSegmentsAssociateRequestSchema,
  type DatasetsDataSegmentsAssociateRequest,
} from "../models/datasets-data-segments-associate-request.js";
import {
  datasetsDataSegmentsBatchDeleteRequestSchema,
  type DatasetsDataSegmentsBatchDeleteRequest,
} from "../models/datasets-data-segments-batch-delete-request.js";
import {
  datasetsDataSegmentsDisassociateRequestSchema,
  type DatasetsDataSegmentsDisassociateRequest,
} from "../models/datasets-data-segments-disassociate-request.js";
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
  listDatasetDataSegmentsResponseSchema,
  type ListDatasetDataSegmentsResponse,
} from "../models/list-dataset-data-segments-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class DataSegments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Associate Data Segments To Dataset
   *
   * @remarks
   * Associates a batch of data segments with a curated dataset. Data segments are time-bounded
   * slices of time series data selected from source session datasets. Data segments that belong to
   * the same time series can't overlap in time, regardless of which dataset they belong to.
   *
   * @returns Success
   *
   * @throws {@link DataSegments.BatchAssociateDataSegmentsToDatasetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateDataSegmentsToDataset(
    request: DataSegments.BatchAssociateDataSegmentsToDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchAssociateDataSegmentsToDatasetResponse,
    DataSegments.BatchAssociateDataSegmentsToDatasetError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datasets/{datasetId}/data-segments/associate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsDataSegmentsAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateDataSegmentsToDatasetResponseSchema },
        errorFactory: DataSegments.BatchAssociateDataSegmentsToDatasetError,
      },
      options,
    );
  }

  /**
   * Batch Delete Dataset Data Segments
   *
   * @remarks
   * Deletes a batch of data segments from a session dataset. Deleting a data segment deletes the
   * underlying time series data for the segment's time range.
   *
   * @returns Success
   *
   * @throws {@link DataSegments.BatchDeleteDatasetDataSegmentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteDatasetDataSegments(
    request: DataSegments.BatchDeleteDatasetDataSegmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteDatasetDataSegmentsResponse, DataSegments.BatchDeleteDatasetDataSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datasets/{datasetId}/data-segments/batch-delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsDataSegmentsBatchDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteDatasetDataSegmentsResponseSchema },
        errorFactory: DataSegments.BatchDeleteDatasetDataSegmentsError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Data Segments From Dataset
   *
   * @remarks
   * Disassociates a batch of data segments from a curated dataset. Disassociating a data segment
   * doesn't delete the underlying data in the source session dataset.
   *
   * @returns Success
   *
   * @throws {@link DataSegments.BatchDisassociateDataSegmentsFromDatasetError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateDataSegmentsFromDataset(
    request: DataSegments.BatchDisassociateDataSegmentsFromDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchDisassociateDataSegmentsFromDatasetResponse,
    DataSegments.BatchDisassociateDataSegmentsFromDatasetError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datasets/{datasetId}/data-segments/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsDataSegmentsDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateDataSegmentsFromDatasetResponseSchema },
        errorFactory: DataSegments.BatchDisassociateDataSegmentsFromDatasetError,
      },
      options,
    );
  }

  /**
   * List Dataset Data Segments
   *
   * @remarks
   * Retrieves a paginated list of data segments associated with a dataset. Use the nextToken
   * parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link DataSegments.ListDatasetDataSegmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasetDataSegments(
    request: DataSegments.ListDatasetDataSegmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDatasetDataSegmentsResponse, DataSegments.ListDatasetDataSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datasets/{datasetId}/data-segments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "datasetVersion", value: request.datasetVersion, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetDataSegmentsResponseSchema },
        errorFactory: DataSegments.ListDatasetDataSegmentsError,
      },
      options,
    );
  }
}

export namespace DataSegments {
  export type BatchAssociateDataSegmentsToDatasetRequest = {
    /** The ID of the curated dataset to associate data segments with. */
    datasetId: string;
    body?: DatasetsDataSegmentsAssociateRequest;
  };

  export class BatchAssociateDataSegmentsToDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateDataSegmentsToDatasetError> = [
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

  export type BatchDeleteDatasetDataSegmentsRequest = {
    /** The ID of the session dataset from which to delete data segments. */
    datasetId: string;
    body?: DatasetsDataSegmentsBatchDeleteRequest;
  };

  export class BatchDeleteDatasetDataSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteDatasetDataSegmentsError> = [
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

  export type BatchDisassociateDataSegmentsFromDatasetRequest = {
    /** The ID of the curated dataset to disassociate data segments from. */
    datasetId: string;
    body?: DatasetsDataSegmentsDisassociateRequest;
  };

  export class BatchDisassociateDataSegmentsFromDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateDataSegmentsFromDatasetError> = [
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

  export type ListDatasetDataSegmentsRequest = {
    /** The ID of the dataset. */
    datasetId: string;
    /** The name of the workspace that contains the dataset. */
    workspaceName: string;
    /** The version of the dataset to list data segments for. */
    datasetVersion?: string;
    /** The maximum number of results to return for each paginated request. Default: 50. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListDatasetDataSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetDataSegmentsError> = [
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
