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
  createDatasetResponseSchema,
  type CreateDatasetResponse,
} from "../models/create-dataset-response.js";
import {
  datasetTypeListDatasetsSchema,
  type DatasetTypeListDatasets,
} from "../models/dataset-type-list-datasets.js";
import {
  datasetsRequestUpdateDatasetSchema,
  type DatasetsRequestUpdateDataset,
} from "../models/datasets-request-update-dataset.js";
import { datasetsRequestSchema, type DatasetsRequest } from "../models/datasets-request.js";
import {
  deleteDatasetResponseSchema,
  type DeleteDatasetResponse,
} from "../models/delete-dataset-response.js";
import {
  describeDatasetResponseSchema,
  type DescribeDatasetResponse,
} from "../models/describe-dataset-response.js";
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
import { listDatasetsResponseSchema, type ListDatasetsResponse } from "../models/list-datasets-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  sourceTypeListDatasetsSchema,
  type SourceTypeListDatasets,
} from "../models/source-type-list-datasets.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateDatasetResponseSchema,
  type UpdateDatasetResponse,
} from "../models/update-dataset-response.js";
import type { Servers } from "../servers.js";

export class Datasets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dataset
   *
   * @remarks
   * Creates a dataset. Session and curated datasets are created in a workspace. A session dataset
   * contains data segments of time series data, and a curated dataset curates data segments
   * selected from source session datasets. A dataset that connects to an external datasource is
   * created outside of a workspace.
   *
   * @returns Success
   *
   * @throws {@link Datasets.CreateDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDataset(
    request: Datasets.CreateDatasetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDatasetResponse, Datasets.CreateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => datasetsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createDatasetResponseSchema },
        errorFactory: Datasets.CreateDatasetError,
      },
      options,
    );
  }

  /**
   * Delete Dataset
   *
   * @remarks
   * Deletes a dataset. This can't be undone. Deleting a session dataset also deletes the underlying
   * time series data in the session. You can't delete a session dataset while a curated dataset
   * references its data segments. First delete the curated dataset or disassociate the data
   * segments. Deleting a curated dataset doesn't delete the underlying data in the source session
   * datasets.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DeleteDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDataset(
    request: Datasets.DeleteDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDatasetResponse, Datasets.DeleteDatasetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/datasets/{datasetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [
          { name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDatasetResponseSchema },
        errorFactory: Datasets.DeleteDatasetError,
      },
      options,
    );
  }

  /**
   * Describe Dataset
   *
   * @remarks
   * Retrieves information about a dataset.
   *
   * @returns Success
   *
   * @throws {@link Datasets.DescribeDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDataset(
    request: Datasets.DescribeDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDatasetResponse, Datasets.DescribeDatasetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datasets/{datasetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [
          { name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) },
          { name: "datasetVersion", value: request.datasetVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDatasetResponseSchema },
        errorFactory: Datasets.DescribeDatasetError,
      },
      options,
    );
  }

  /**
   * List Datasets
   *
   * @remarks
   * Retrieves a paginated list of datasets for a specific target resource.
   *
   * @returns Success
   *
   * @throws {@link Datasets.ListDatasetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasets(
    request: Datasets.ListDatasetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDatasetsResponse, Datasets.ListDatasetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datasets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "sourceType", value: request.sourceType, schema: sourceTypeListDatasetsSchema },
          { name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) },
          {
            name: "datasetType",
            value: request.datasetType,
            schema: s.optional(s.lazy(() => datasetTypeListDatasetsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetsResponseSchema },
        errorFactory: Datasets.ListDatasetsError,
      },
      options,
    );
  }

  /**
   * Update Dataset
   *
   * @remarks
   * Updates a dataset.
   *
   * @returns Success
   *
   * @throws {@link Datasets.UpdateDatasetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDataset(
    request: Datasets.UpdateDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDatasetResponse, Datasets.UpdateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/datasets/{datasetId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => datasetsRequestUpdateDatasetSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDatasetResponseSchema },
        errorFactory: Datasets.UpdateDatasetError,
      },
      options,
    );
  }
}

export namespace Datasets {
  export type CreateDatasetRequest = {
    body?: DatasetsRequest;
  };

  export class CreateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatasetError> = [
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

  export type DeleteDatasetRequest = {
    /** The ID of the dataset. */
    datasetId: string;
    /** The name of the workspace that contains the dataset. */
    workspaceName?: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeleteDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDatasetError> = [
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

  export type DescribeDatasetRequest = {
    /** The ID of the dataset. */
    datasetId: string;
    /** The name of the workspace that contains the dataset. */
    workspaceName?: string;
    /** The version of the dataset. */
    datasetVersion?: string;
  };

  export class DescribeDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDatasetError> = [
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

  export type ListDatasetsRequest = {
    /** The type of data source for the dataset. */
    sourceType: SourceTypeListDatasets;
    /** The name of the workspace to filter datasets by. */
    workspaceName?: string;
    /**
     * The type of dataset to filter by: a session dataset, a curated dataset, or a connection to an
     * external datasource.
     */
    datasetType?: DatasetTypeListDatasets;
    /** The token for the next set of results, or null if there are no additional results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
  };

  export class ListDatasetsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetsError> = [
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

  export type UpdateDatasetRequest = {
    /** The ID of the dataset. */
    datasetId: string;
    body?: DatasetsRequestUpdateDataset;
  };

  export class UpdateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatasetError> = [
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
