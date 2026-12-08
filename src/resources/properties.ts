import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { aggregateTypeSchema, type AggregateType } from "../models/aggregate-type.js";
import {
  assetsPropertiesRequestSchema,
  type AssetsPropertiesRequest,
} from "../models/assets-properties-request.js";
import {
  batchGetAssetPropertyAggregatesResponseSchema,
  type BatchGetAssetPropertyAggregatesResponse,
} from "../models/batch-get-asset-property-aggregates-response.js";
import {
  batchGetAssetPropertyValueHistoryResponseSchema,
  type BatchGetAssetPropertyValueHistoryResponse,
} from "../models/batch-get-asset-property-value-history-response.js";
import {
  batchGetAssetPropertyValueResponseSchema,
  type BatchGetAssetPropertyValueResponse,
} from "../models/batch-get-asset-property-value-response.js";
import {
  batchPutAssetPropertyValueResponseSchema,
  type BatchPutAssetPropertyValueResponse,
} from "../models/batch-put-asset-property-value-response.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  describeAssetPropertyResponseSchema,
  type DescribeAssetPropertyResponse,
} from "../models/describe-asset-property-response.js";
import { filterSchema, type Filter } from "../models/filter.js";
import {
  getAssetPropertyAggregatesResponseSchema,
  type GetAssetPropertyAggregatesResponse,
} from "../models/get-asset-property-aggregates-response.js";
import {
  getAssetPropertyValueHistoryResponseSchema,
  type GetAssetPropertyValueHistoryResponse,
} from "../models/get-asset-property-value-history-response.js";
import {
  getAssetPropertyValueResponseSchema,
  type GetAssetPropertyValueResponse,
} from "../models/get-asset-property-value-response.js";
import {
  getInterpolatedAssetPropertyValuesResponseSchema,
  type GetInterpolatedAssetPropertyValuesResponse,
} from "../models/get-interpolated-asset-property-values-response.js";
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
  listAssetModelPropertiesResponseSchema,
  type ListAssetModelPropertiesResponse,
} from "../models/list-asset-model-properties-response.js";
import {
  listAssetPropertiesResponseSchema,
  type ListAssetPropertiesResponse,
} from "../models/list-asset-properties-response.js";
import {
  propertiesBatchAggregatesRequestSchema,
  type PropertiesBatchAggregatesRequest,
} from "../models/properties-batch-aggregates-request.js";
import {
  propertiesBatchHistoryRequestSchema,
  type PropertiesBatchHistoryRequest,
} from "../models/properties-batch-history-request.js";
import {
  propertiesBatchLatestRequestSchema,
  type PropertiesBatchLatestRequest,
} from "../models/properties-batch-latest-request.js";
import { propertiesRequestSchema, type PropertiesRequest } from "../models/properties-request.js";
import { qualityVariantCccbdlSchema, type QualityVariantCccbdl } from "../models/quality-variant-cccbdl.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  timeOrderingVariantVepcouSchema,
  type TimeOrderingVariantVepcou,
} from "../models/time-ordering-variant-vepcou.js";
import type { Servers } from "../servers.js";

export class Properties {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Asset Property Aggregates
   *
   * @remarks
   * Gets aggregated values (for example, average, minimum, and maximum) for one or more asset
   * properties. For more information, see Querying aggregates in the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Properties.BatchGetAssetPropertyAggregatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetAssetPropertyAggregates(
    request: Properties.BatchGetAssetPropertyAggregatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetAssetPropertyAggregatesResponse, Properties.BatchGetAssetPropertyAggregatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/properties/batch/aggregates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => propertiesBatchAggregatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetAssetPropertyAggregatesResponseSchema },
        errorFactory: Properties.BatchGetAssetPropertyAggregatesError,
      },
      options,
    );
  }

  /**
   * Batch Get Asset Property Value
   *
   * @remarks
   * Gets the current value for one or more asset properties. For more information, see Querying
   * current values in the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Properties.BatchGetAssetPropertyValueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetAssetPropertyValue(
    request: Properties.BatchGetAssetPropertyValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetAssetPropertyValueResponse, Properties.BatchGetAssetPropertyValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/properties/batch/latest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => propertiesBatchLatestRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetAssetPropertyValueResponseSchema },
        errorFactory: Properties.BatchGetAssetPropertyValueError,
      },
      options,
    );
  }

  /**
   * Batch Get Asset Property Value History
   *
   * @remarks
   * Gets the historical values for one or more asset properties. For more information, see Querying
   * historical values in the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Properties.BatchGetAssetPropertyValueHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetAssetPropertyValueHistory(
    request: Properties.BatchGetAssetPropertyValueHistoryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetAssetPropertyValueHistoryResponse,
    Properties.BatchGetAssetPropertyValueHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/properties/batch/history"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => propertiesBatchHistoryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetAssetPropertyValueHistoryResponseSchema },
        errorFactory: Properties.BatchGetAssetPropertyValueHistoryError,
      },
      options,
    );
  }

  /**
   * Batch Put Asset Property Value
   *
   * @remarks
   * Sends a list of asset property values to IoT SiteWise. Each value is a timestamp-quality-value
   * (TQV) data point. For more information, see Ingesting data using the API in the IoT SiteWise
   * User Guide. To identify an asset property, you must specify one of the following: The assetId
   * and propertyId of an asset property. A propertyAlias, which is a data stream alias (for
   * example, /company/windfarm/3/turbine/7/temperature). To define an asset property's alias, see
   * UpdateAssetProperty. With respect to Unix epoch time, IoT SiteWise accepts only TQVs that have
   * a timestamp of no more than 7 days in the past and no more than 10 minutes in the future. IoT
   * SiteWise rejects timestamps outside of the inclusive range of [-7 days, +10 minutes] and
   * returns a TimestampOutOfRangeException error. For each asset property, IoT SiteWise overwrites
   * TQVs with duplicate timestamps unless the newer TQV has a different quality. For example, if
   * you store a TQV {T1, GOOD, V1}, then storing {T1, GOOD, V2} replaces the existing TQV. IoT
   * SiteWise authorizes access to each BatchPutAssetPropertyValue entry individually. For more
   * information, see BatchPutAssetPropertyValue authorization in the IoT SiteWise User Guide
   *
   * @returns Success
   *
   * @throws {@link Properties.BatchPutAssetPropertyValueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchPutAssetPropertyValue(
    request: Properties.BatchPutAssetPropertyValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchPutAssetPropertyValueResponse, Properties.BatchPutAssetPropertyValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/properties"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => propertiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutAssetPropertyValueResponseSchema },
        errorFactory: Properties.BatchPutAssetPropertyValueError,
      },
      options,
    );
  }

  /**
   * Describe Asset Property
   *
   * @remarks
   * Retrieves information about an asset property. When you call this operation for an attribute
   * property, this response includes the default attribute value that you define in the asset
   * model. If you update the default value in the model, this operation's response includes the new
   * default value. This operation doesn't return the value of the asset property. To get the value
   * of an asset property, use GetAssetPropertyValue.
   *
   * @returns Success
   *
   * @throws {@link Properties.DescribeAssetProperty2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssetProperty2(
    request: Properties.DescribeAssetProperty2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeAssetPropertyResponse, Properties.DescribeAssetProperty2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/properties/{propertyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetId", value: request.assetId, schema: s.string() },
          { name: "propertyId", value: request.propertyId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAssetPropertyResponseSchema },
        errorFactory: Properties.DescribeAssetProperty2Error,
      },
      options,
    );
  }

  /**
   * Get Asset Property Aggregates
   *
   * @remarks
   * Gets aggregated values for an asset property. For more information, see Querying aggregates in
   * the IoT SiteWise User Guide. To identify an asset property, you must specify one of the
   * following: The assetId and propertyId of an asset property. A propertyAlias, which is a data
   * stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset
   * property's alias, see UpdateAssetProperty.
   *
   * @returns Success
   *
   * @throws {@link Properties.GetAssetPropertyAggregatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssetPropertyAggregates(
    request: Properties.GetAssetPropertyAggregatesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssetPropertyAggregatesResponse, Properties.GetAssetPropertyAggregatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/properties/aggregates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "aggregateTypes",
            value: request.aggregateTypes,
            schema: s.array(s.lazy(() => aggregateTypeSchema)),
          },
          { name: "resolution", value: request.resolution, schema: s.string() },
          { name: "startDate", value: request.startDate, schema: s.dateTime() },
          { name: "endDate", value: request.endDate, schema: s.dateTime() },
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "propertyId", value: request.propertyId, schema: s.optional(s.string()) },
          { name: "propertyAlias", value: request.propertyAlias, schema: s.optional(s.string()) },
          {
            name: "qualities",
            value: request.qualities,
            schema: s.optional(s.array(s.lazy(() => qualityVariantCccbdlSchema))),
          },
          {
            name: "timeOrdering",
            value: request.timeOrdering,
            schema: s.optional(s.lazy(() => timeOrderingVariantVepcouSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssetPropertyAggregatesResponseSchema },
        errorFactory: Properties.GetAssetPropertyAggregatesError,
      },
      options,
    );
  }

  /**
   * Get Asset Property Value
   *
   * @remarks
   * Gets an asset property's current value. For more information, see Querying current values in
   * the IoT SiteWise User Guide. To identify an asset property, you must specify one of the
   * following: The assetId and propertyId of an asset property. A propertyAlias, which is a data
   * stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset
   * property's alias, see UpdateAssetProperty.
   *
   * @returns Success
   *
   * @throws {@link Properties.GetAssetPropertyValueError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssetPropertyValue(
    request: Properties.GetAssetPropertyValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetAssetPropertyValueResponse, Properties.GetAssetPropertyValueError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/properties/latest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "propertyId", value: request.propertyId, schema: s.optional(s.string()) },
          { name: "propertyAlias", value: request.propertyAlias, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssetPropertyValueResponseSchema },
        errorFactory: Properties.GetAssetPropertyValueError,
      },
      options,
    );
  }

  /**
   * Get Asset Property Value History
   *
   * @remarks
   * Gets the history of an asset property's values. For more information, see Querying historical
   * values in the IoT SiteWise User Guide. To identify an asset property, you must specify one of
   * the following: The assetId and propertyId of an asset property. A propertyAlias, which is a
   * data stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset
   * property's alias, see UpdateAssetProperty.
   *
   * @returns Success
   *
   * @throws {@link Properties.GetAssetPropertyValueHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssetPropertyValueHistory(
    request: Properties.GetAssetPropertyValueHistoryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetAssetPropertyValueHistoryResponse, Properties.GetAssetPropertyValueHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/properties/history"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "propertyId", value: request.propertyId, schema: s.optional(s.string()) },
          { name: "propertyAlias", value: request.propertyAlias, schema: s.optional(s.string()) },
          { name: "startDate", value: request.startDate, schema: s.optional(s.dateTime()) },
          { name: "endDate", value: request.endDate, schema: s.optional(s.dateTime()) },
          {
            name: "qualities",
            value: request.qualities,
            schema: s.optional(s.array(s.lazy(() => qualityVariantCccbdlSchema))),
          },
          {
            name: "timeOrdering",
            value: request.timeOrdering,
            schema: s.optional(s.lazy(() => timeOrderingVariantVepcouSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssetPropertyValueHistoryResponseSchema },
        errorFactory: Properties.GetAssetPropertyValueHistoryError,
      },
      options,
    );
  }

  /**
   * Get Interpolated Asset Property Values
   *
   * @remarks
   * Get interpolated values for an asset property for a specified time interval, during a period of
   * time. If your time series is missing data points during the specified time interval, you can
   * use interpolation to estimate the missing data. For example, you can use this operation to
   * return the interpolated temperature values for a wind turbine every 24 hours over a duration of
   * 7 days. To identify an asset property, you must specify one of the following: The assetId and
   * propertyId of an asset property. A propertyAlias, which is a data stream alias (for example,
   * /company/windfarm/3/turbine/7/temperature). To define an asset property's alias, see
   * UpdateAssetProperty.
   *
   * @returns Success
   *
   * @throws {@link Properties.GetInterpolatedAssetPropertyValuesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInterpolatedAssetPropertyValues(
    request: Properties.GetInterpolatedAssetPropertyValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetInterpolatedAssetPropertyValuesResponse,
    Properties.GetInterpolatedAssetPropertyValuesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/properties/interpolated"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "startTimeInSeconds", value: request.startTimeInSeconds, schema: s.int() },
          { name: "endTimeInSeconds", value: request.endTimeInSeconds, schema: s.int() },
          { name: "quality", value: request.quality, schema: qualityVariantCccbdlSchema },
          { name: "intervalInSeconds", value: request.intervalInSeconds, schema: s.int() },
          { name: "type", value: request.type, schema: s.string() },
          { name: "assetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "propertyId", value: request.propertyId, schema: s.optional(s.string()) },
          { name: "propertyAlias", value: request.propertyAlias, schema: s.optional(s.string()) },
          {
            name: "startTimeOffsetInNanos",
            value: request.startTimeOffsetInNanos,
            schema: s.optional(s.int()),
          },
          { name: "endTimeOffsetInNanos", value: request.endTimeOffsetInNanos, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "intervalWindowInSeconds",
            value: request.intervalWindowInSeconds,
            schema: s.optional(s.int()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInterpolatedAssetPropertyValuesResponseSchema },
        errorFactory: Properties.GetInterpolatedAssetPropertyValuesError,
      },
      options,
    );
  }

  /**
   * List Asset Model Properties
   *
   * @remarks
   * Retrieves a paginated list of properties associated with an asset model. If you update
   * properties associated with the model before you finish listing all the properties, you need to
   * start all over again.
   *
   * @returns Success
   *
   * @throws {@link Properties.ListAssetModelProperties2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetModelProperties2(
    request: Properties.ListAssetModelProperties2Request,
    options?: RequestOptions,
  ): ApiPromise<ListAssetModelPropertiesResponse, Properties.ListAssetModelProperties2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}/properties"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetModelId", value: request.assetModelId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "filter", value: request.filter, schema: s.optional(s.lazy(() => filterSchema)) },
          { name: "assetModelVersion", value: request.assetModelVersion, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetModelPropertiesResponseSchema },
        errorFactory: Properties.ListAssetModelProperties2Error,
      },
      options,
    );
  }

  /**
   * List Asset Properties
   *
   * @remarks
   * Retrieves a paginated list of properties associated with an asset. If you update properties
   * associated with the model before you finish listing all the properties, you need to start all
   * over again.
   *
   * @returns Success
   *
   * @throws {@link Properties.ListAssetProperties2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetProperties2(
    request: Properties.ListAssetProperties2Request,
    options?: RequestOptions,
  ): ApiPromise<ListAssetPropertiesResponse, Properties.ListAssetProperties2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/properties"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "filter", value: request.filter, schema: s.optional(s.lazy(() => filterSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetPropertiesResponseSchema },
        errorFactory: Properties.ListAssetProperties2Error,
      },
      options,
    );
  }

  /**
   * Update Asset Property
   *
   * @remarks
   * Updates an asset property's alias and notification state. This operation overwrites the
   * property's existing alias and notification state. To keep your existing property's alias or
   * notification state, you must include the existing values in the UpdateAssetProperty request.
   * For more information, see DescribeAssetProperty.
   *
   * @returns Success
   *
   * @throws {@link Properties.UpdateAssetProperty2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAssetProperty2(
    request: Properties.UpdateAssetProperty2Request,
    options?: RequestOptions,
  ): ApiPromise<string, Properties.UpdateAssetProperty2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/assets/{assetId}/properties/{propertyId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "assetId", value: request.assetId, schema: s.string() },
          { name: "propertyId", value: request.propertyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assetsPropertiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Properties.UpdateAssetProperty2Error,
      },
      options,
    );
  }
}

export namespace Properties {
  export type BatchGetAssetPropertyAggregatesRequest = {
    body?: PropertiesBatchAggregatesRequest;
  };

  export class BatchGetAssetPropertyAggregatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetAssetPropertyAggregatesError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchGetAssetPropertyValueRequest = {
    body?: PropertiesBatchLatestRequest;
  };

  export class BatchGetAssetPropertyValueError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetAssetPropertyValueError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchGetAssetPropertyValueHistoryRequest = {
    body?: PropertiesBatchHistoryRequest;
  };

  export class BatchGetAssetPropertyValueHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetAssetPropertyValueHistoryError> = [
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
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchPutAssetPropertyValueRequest = {
    body?: PropertiesRequest;
  };

  export class BatchPutAssetPropertyValueError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutAssetPropertyValueError> = [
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeAssetProperty2Request = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The ID of the asset property. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId: string;
  };

  export class DescribeAssetProperty2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssetProperty2Error> = [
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

  export type GetAssetPropertyAggregatesRequest = {
    /** The data aggregating function. */
    aggregateTypes: AggregateType[];
    /** The time interval over which to aggregate data. */
    resolution: string;
    /**
     * The exclusive start of the range from which to query historical data, expressed in seconds in
     * Unix epoch time.
     */
    startDate: Date;
    /**
     * The inclusive end of the range from which to query historical data, expressed in seconds in
     * Unix epoch time.
     */
    endDate: Date;
    /** The ID of the asset, in UUID format. */
    assetId?: string;
    /** The ID of the asset property, in UUID format. */
    propertyId?: string;
    /**
     * The alias that identifies the property, such as an OPC-UA server data stream path (for
     * example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping
     * industrial data streams to asset properties in the IoT SiteWise User Guide.
     */
    propertyAlias?: string;
    /** The quality by which to filter asset data. */
    qualities?: QualityVariantCccbdl[];
    /** The chronological sorting order of the requested information. Default: ASCENDING */
    timeOrdering?: TimeOrderingVariantVepcou;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return for each paginated request. A result set is returned
     * in the two cases, whichever occurs first. The size of the result set is equal to 1 MB. The
     * number of data points in the result set is equal to the value of maxResults. The maximum
     * value of maxResults is 2500.
     */
    maxResults?: number;
  };

  export class GetAssetPropertyAggregatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssetPropertyAggregatesError> = [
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetAssetPropertyValueRequest = {
    /** The ID of the asset, in UUID format. */
    assetId?: string;
    /** The ID of the asset property, in UUID format. */
    propertyId?: string;
    /**
     * The alias that identifies the property, such as an OPC-UA server data stream path (for
     * example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping
     * industrial data streams to asset properties in the IoT SiteWise User Guide.
     */
    propertyAlias?: string;
  };

  export class GetAssetPropertyValueError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssetPropertyValueError> = [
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetAssetPropertyValueHistoryRequest = {
    /** The ID of the asset, in UUID format. */
    assetId?: string;
    /** The ID of the asset property, in UUID format. */
    propertyId?: string;
    /**
     * The alias that identifies the property, such as an OPC-UA server data stream path (for
     * example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping
     * industrial data streams to asset properties in the IoT SiteWise User Guide.
     */
    propertyAlias?: string;
    /**
     * The exclusive start of the range from which to query historical data, expressed in seconds in
     * Unix epoch time.
     */
    startDate?: Date;
    /**
     * The inclusive end of the range from which to query historical data, expressed in seconds in
     * Unix epoch time.
     */
    endDate?: Date;
    /** The quality by which to filter asset data. */
    qualities?: QualityVariantCccbdl[];
    /** The chronological sorting order of the requested information. Default: ASCENDING */
    timeOrdering?: TimeOrderingVariantVepcou;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return for each paginated request. A result set is returned
     * in the two cases, whichever occurs first. The size of the result set is equal to 4 MB. The
     * number of data points in the result set is equal to the value of maxResults. The maximum
     * value of maxResults is 20000.
     */
    maxResults?: number;
  };

  export class GetAssetPropertyValueHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssetPropertyValueHistoryError> = [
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetInterpolatedAssetPropertyValuesRequest = {
    /**
     * The exclusive start of the range from which to interpolate data, expressed in seconds in Unix
     * epoch time.
     */
    startTimeInSeconds: number;
    /**
     * The inclusive end of the range from which to interpolate data, expressed in seconds in Unix
     * epoch time.
     */
    endTimeInSeconds: number;
    /**
     * The quality of the asset property value. You can use this parameter as a filter to choose
     * only the asset property values that have a specific quality.
     */
    quality: QualityVariantCccbdl;
    /**
     * The time interval in seconds over which to interpolate data. Each interval starts when the
     * previous one ends.
     */
    intervalInSeconds: number;
    /**
     * The interpolation type. Valid values: LINEAR_INTERPOLATION | LOCF_INTERPOLATION
     * LINEAR_INTERPOLATION – Estimates missing data using linear interpolation. For example, you
     * can use this operation to return the interpolated temperature values for a wind turbine every
     * 24 hours over a duration of 7 days. If the interpolation starts July 1, 2021, at 9 AM, IoT
     * SiteWise returns the first interpolated value on July 2, 2021, at 9 AM, the second
     * interpolated value on July 3, 2021, at 9 AM, and so on. LOCF_INTERPOLATION – Estimates
     * missing data using last observation carried forward interpolation If no da
     */
    type: string;
    /** The ID of the asset, in UUID format. */
    assetId?: string;
    /** The ID of the asset property, in UUID format. */
    propertyId?: string;
    /**
     * The alias that identifies the property, such as an OPC-UA server data stream path (for
     * example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping
     * industrial data streams to asset properties in the IoT SiteWise User Guide.
     */
    propertyAlias?: string;
    /** The nanosecond offset converted from startTimeInSeconds. */
    startTimeOffsetInNanos?: number;
    /** The nanosecond offset converted from endTimeInSeconds. */
    endTimeOffsetInNanos?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return for each paginated request. If not specified, the
     * default value is 10.
     */
    maxResults?: number;
    /**
     * The query interval for the window, in seconds. IoT SiteWise computes each interpolated value
     * by using data points from the timestamp of each interval, minus the window to the timestamp
     * of each interval plus the window. If not specified, the window ranges between the start time
     * minus the interval and the end time plus the interval. If you specify a value for the
     * intervalWindowInSeconds parameter, the value for the type parameter must be
     * LINEAR_INTERPOLATION. If a data point isn't found during the specified query window, IoT
     * SiteWise won't return an interpolated value for the interval. This indi
     */
    intervalWindowInSeconds?: number;
  };

  export class GetInterpolatedAssetPropertyValuesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInterpolatedAssetPropertyValuesError> = [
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
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAssetModelProperties2Request = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return for each paginated request. If not specified, the
     * default value is 50.
     */
    maxResults?: number;
    /**
     * Filters the requested list of asset model properties. You can choose one of the following
     * options: ALL – The list includes all asset model properties for a given asset model ID. BASE
     * – The list includes only base asset model properties for a given asset model ID. Default:
     * BASE
     */
    filter?: Filter;
    /**
     * The version alias that specifies the latest or active version of the asset model. The details
     * are returned in the response. The default value is LATEST. See Asset model versions in the
     * IoT SiteWise User Guide.
     */
    assetModelVersion?: string;
  };

  export class ListAssetModelProperties2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetModelProperties2Error> = [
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

  export type ListAssetProperties2Request = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /**
     * The maximum number of results to return for each paginated request. If not specified, the
     * default value is 50.
     */
    maxResults?: number;
    /**
     * Filters the requested list of asset properties. You can choose one of the following options:
     * ALL – The list includes all asset properties for a given asset model ID. BASE – The list
     * includes only base asset properties for a given asset model ID. Default: BASE
     */
    filter?: Filter;
  };

  export class ListAssetProperties2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetProperties2Error> = [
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

  export type UpdateAssetProperty2Request = {
    /**
     * The ID of the asset to be updated. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The ID of the asset property to be updated. This can be either the actual ID in UUID format,
     * or else externalId: followed by the external ID, if it has one. For more information, see
     * Referencing objects with external IDs in the IoT SiteWise User Guide.
     */
    propertyId: string;
    body?: AssetsPropertiesRequest;
  };

  export class UpdateAssetProperty2Error extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssetProperty2Error> = [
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
