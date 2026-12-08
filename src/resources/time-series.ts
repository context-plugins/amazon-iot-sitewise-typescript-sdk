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
  describeTimeSeriesResponseSchema,
  type DescribeTimeSeriesResponse,
} from "../models/describe-time-series-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listTimeSeriesResponseSchema,
  type ListTimeSeriesResponse,
} from "../models/list-time-series-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { timeSeriesTypeSchema, type TimeSeriesType } from "../models/time-series-type.js";
import {
  timeseriesAssociateRequestSchema,
  type TimeseriesAssociateRequest,
} from "../models/timeseries-associate-request.js";
import {
  timeseriesDeleteRequestSchema,
  type TimeseriesDeleteRequest,
} from "../models/timeseries-delete-request.js";
import {
  timeseriesDisassociateRequestSchema,
  type TimeseriesDisassociateRequest,
} from "../models/timeseries-disassociate-request.js";
import type { Servers } from "../servers.js";

export class TimeSeries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Time Series To Asset Property
   *
   * @remarks
   * Associates a time series (data stream) with an asset property.
   *
   * @returns Success
   *
   * @throws {@link TimeSeries.AssociateTimeSeriesToAssetPropertyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateTimeSeriesToAssetProperty(
    request: TimeSeries.AssociateTimeSeriesToAssetPropertyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, TimeSeries.AssociateTimeSeriesToAssetPropertyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/timeseries/associate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "alias", value: request.alias, schema: s.string() },
          { name: "assetId", value: request.assetId, schema: s.string() },
          { name: "propertyId", value: request.propertyId, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => timeseriesAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: TimeSeries.AssociateTimeSeriesToAssetPropertyError,
      },
      options,
    );
  }

  /**
   * Delete Time Series
   *
   * @remarks
   * Deletes a time series (data stream). If you delete a time series that's associated with an
   * asset property, the asset property still exists, but the time series will no longer be
   * associated with this asset property. You can't delete a time series until all of its data
   * segments have been deleted from session datasets. To identify a time series, do one of the
   * following: If the time series isn't associated with an asset property, specify the alias of the
   * time series. If the time series is associated with an asset property, specify one of the
   * following: The alias of the time series. The assetId and propertyId that identifies the asset
   * property.
   *
   * @returns Success
   *
   * @throws {@link TimeSeries.DeleteTimeSeriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTimeSeries(
    request: TimeSeries.DeleteTimeSeriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, TimeSeries.DeleteTimeSeriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/timeseries/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "alias", value: request.alias, schema: s.optional(s.string()) },
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "propertyId", value: request.propertyId, schema: s.optional(s.string()) },
          { name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => timeseriesDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: TimeSeries.DeleteTimeSeriesError,
      },
      options,
    );
  }

  /**
   * Describe Time Series
   *
   * @remarks
   * Retrieves information about a time series (data stream). To identify a time series, do one of
   * the following: If the time series isn't associated with an asset property, specify the alias of
   * the time series. If the time series is associated with an asset property, specify one of the
   * following: The alias of the time series. The assetId and propertyId that identifies the asset
   * property.
   *
   * @returns Success
   *
   * @throws {@link TimeSeries.DescribeTimeSeriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTimeSeries(
    request: TimeSeries.DescribeTimeSeriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeTimeSeriesResponse, TimeSeries.DescribeTimeSeriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/timeseries/describe"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "alias", value: request.alias, schema: s.optional(s.string()) },
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "propertyId", value: request.propertyId, schema: s.optional(s.string()) },
          { name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeTimeSeriesResponseSchema },
        errorFactory: TimeSeries.DescribeTimeSeriesError,
      },
      options,
    );
  }

  /**
   * Disassociate Time Series From Asset Property
   *
   * @remarks
   * Disassociates a time series (data stream) from an asset property.
   *
   * @returns Success
   *
   * @throws {@link TimeSeries.DisassociateTimeSeriesFromAssetPropertyError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateTimeSeriesFromAssetProperty(
    request: TimeSeries.DisassociateTimeSeriesFromAssetPropertyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, TimeSeries.DisassociateTimeSeriesFromAssetPropertyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/timeseries/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "alias", value: request.alias, schema: s.string() },
          { name: "assetId", value: request.assetId, schema: s.string() },
          { name: "propertyId", value: request.propertyId, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => timeseriesDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: TimeSeries.DisassociateTimeSeriesFromAssetPropertyError,
      },
      options,
    );
  }

  /**
   * List Time Series
   *
   * @remarks
   * Retrieves a paginated list of time series (data streams).
   *
   * @returns Success
   *
   * @throws {@link TimeSeries.ListTimeSeriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTimeSeries(
    request: TimeSeries.ListTimeSeriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListTimeSeriesResponse, TimeSeries.ListTimeSeriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/timeseries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "aliasPrefix", value: request.aliasPrefix, schema: s.optional(s.string()) },
          {
            name: "timeSeriesType",
            value: request.timeSeriesType,
            schema: s.optional(s.lazy(() => timeSeriesTypeSchema)),
          },
          { name: "workspaceName", value: request.workspaceName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTimeSeriesResponseSchema },
        errorFactory: TimeSeries.ListTimeSeriesError,
      },
      options,
    );
  }
}

export namespace TimeSeries {
  export type AssociateTimeSeriesToAssetPropertyRequest = {
    /** The alias that identifies the time series. */
    alias: string;
    /**
     * The ID of the asset in which the asset property was created. This can be either the actual ID
     * in UUID format, or else externalId: followed by the external ID, if it has one. For more
     * information, see Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The ID of the asset property. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId: string;
    body?: TimeseriesAssociateRequest;
  };

  export class AssociateTimeSeriesToAssetPropertyError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateTimeSeriesToAssetPropertyError> = [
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

  export type DeleteTimeSeriesRequest = {
    /** The alias that identifies the time series. */
    alias?: string;
    /**
     * The ID of the asset in which the asset property was created. This can be either the actual ID
     * in UUID format, or else externalId: followed by the external ID, if it has one. For more
     * information, see Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId?: string;
    /**
     * The ID of the asset property. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId?: string;
    /** The name of the workspace. */
    workspaceName?: string;
    body?: TimeseriesDeleteRequest;
  };

  export class DeleteTimeSeriesError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTimeSeriesError> = [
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

  export type DescribeTimeSeriesRequest = {
    /** The alias that identifies the time series. */
    alias?: string;
    /**
     * The ID of the asset in which the asset property was created. This can be either the actual ID
     * in UUID format, or else externalId: followed by the external ID, if it has one. For more
     * information, see Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId?: string;
    /**
     * The ID of the asset property. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId?: string;
    /** The name of the workspace. */
    workspaceName?: string;
  };

  export class DescribeTimeSeriesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTimeSeriesError> = [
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

  export type DisassociateTimeSeriesFromAssetPropertyRequest = {
    /** The alias that identifies the time series. */
    alias: string;
    /**
     * The ID of the asset in which the asset property was created. This can be either the actual ID
     * in UUID format, or else externalId: followed by the external ID, if it has one. For more
     * information, see Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The ID of the asset property. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId: string;
    body?: TimeseriesDisassociateRequest;
  };

  export class DisassociateTimeSeriesFromAssetPropertyError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateTimeSeriesFromAssetPropertyError> = [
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

  export type ListTimeSeriesRequest = {
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
    /**
     * The ID of the asset in which the asset property was created. This can be either the actual ID
     * in UUID format, or else externalId: followed by the external ID, if it has one. For more
     * information, see Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId?: string;
    /** The alias prefix of the time series. */
    aliasPrefix?: string;
    /**
     * The type of the time series. The time series type can be one of the following values:
     * ASSOCIATED – The time series is associated with an asset property. DISASSOCIATED – The time
     * series isn't associated with any asset property.
     */
    timeSeriesType?: TimeSeriesType;
    /** The name of the workspace. */
    workspaceName?: string;
  };

  export class ListTimeSeriesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTimeSeriesError> = [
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
