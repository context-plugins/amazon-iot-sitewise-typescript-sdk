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
  assistantInvocationRequestSchema,
  type AssistantInvocationRequest,
} from "../models/assistant-invocation-request.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  describeComputationModelExecutionSummaryResponseSchema,
  type DescribeComputationModelExecutionSummaryResponse,
} from "../models/describe-computation-model-execution-summary-response.js";
import {
  getCaptureDataResponseSchema,
  type GetCaptureDataResponse,
} from "../models/get-capture-data-response.js";
import {
  getQueryResultsResponseSchema,
  type GetQueryResultsResponse,
} from "../models/get-query-results-response.js";
import {
  getSearchResultsResponseSchema,
  type GetSearchResultsResponse,
} from "../models/get-search-results-response.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  invokeAssistantResponseSchema,
  type InvokeAssistantResponse,
} from "../models/invoke-assistant-response.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listAssetRelationshipsResponseSchema,
  type ListAssetRelationshipsResponse,
} from "../models/list-asset-relationships-response.js";
import {
  listCompositionRelationshipsResponseSchema,
  type ListCompositionRelationshipsResponse,
} from "../models/list-composition-relationships-response.js";
import {
  listComputationModelResolveToResourcesResponseSchema,
  type ListComputationModelResolveToResourcesResponse,
} from "../models/list-computation-model-resolve-to-resources-response.js";
import {
  listDatasetDataSegmentRelationshipsResponseSchema,
  type ListDatasetDataSegmentRelationshipsResponse,
} from "../models/list-dataset-data-segment-relationships-response.js";
import {
  resolveToResourceTypeSchema,
  type ResolveToResourceType,
} from "../models/resolve-to-resource-type.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { traversalTypeSchema, type TraversalType } from "../models/traversal-type.js";
import {
  workspacesGetCaptureDataRequestSchema,
  type WorkspacesGetCaptureDataRequest,
} from "../models/workspaces-get-capture-data-request.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Computation Model Execution Summary
   *
   * @remarks
   * Retrieves information about the execution summary of a computation model.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeComputationModelExecutionSummaryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeComputationModelExecutionSummary(
    request: Operations.DescribeComputationModelExecutionSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeComputationModelExecutionSummaryResponse,
    Operations.DescribeComputationModelExecutionSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/computation-models/{computationModelId}/execution-summary"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "computationModelId", value: request.computationModelId, schema: s.string() }],
        query: [
          {
            name: "resolveToResourceType",
            value: request.resolveToResourceType,
            schema: s.optional(s.lazy(() => resolveToResourceTypeSchema)),
          },
          { name: "resolveToResourceId", value: request.resolveToResourceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeComputationModelExecutionSummaryResponseSchema },
        errorFactory: Operations.DescribeComputationModelExecutionSummaryError,
      },
      options,
    );
  }

  /**
   * Get Capture Data
   *
   * @remarks
   * Retrieves video data for a specific time range.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCaptureDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCaptureData(
    request: Operations.GetCaptureDataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCaptureDataResponse, Operations.GetCaptureDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/get-capture-data"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "workspaceName", value: request.workspaceName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => workspacesGetCaptureDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCaptureDataResponseSchema },
        errorFactory: Operations.GetCaptureDataError,
      },
      options,
    );
  }

  /**
   * Get Query Results
   *
   * @remarks
   * Retrieves the paginated results of a query. Returns empty rows if the query is not yet
   * complete.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetQueryResultsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueryResults(
    request: Operations.GetQueryResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueryResultsResponse, Operations.GetQueryResultsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/queries/{queryId}/results"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "queryId", value: request.queryId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueryResultsResponseSchema },
        errorFactory: Operations.GetQueryResultsError,
      },
      options,
    );
  }

  /**
   * Get Search Results
   *
   * @remarks
   * Retrieves the ranked results of a search, ordered by descending relevance score. Results are
   * available only after the search has reached the SUCCEEDED status. Calling this on a search that
   * exists but has not yet completed returns InvalidRequestException, while calling it on a search
   * that does not exist returns ResourceNotFoundException. The response is paginated: when
   * nextToken is present, pass it on a subsequent call to retrieve the next page.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSearchResultsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSearchResults(
    request: Operations.GetSearchResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSearchResultsResponse, Operations.GetSearchResultsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/workspaces/{workspaceName}/searches/{searchId}/results"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "searchId", value: request.searchId, schema: s.string() },
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSearchResultsResponseSchema },
        errorFactory: Operations.GetSearchResultsError,
      },
      options,
    );
  }

  /**
   * Invoke Assistant
   *
   * @remarks
   * Invokes SiteWise Assistant to start or continue a conversation.
   *
   * @returns Success
   *
   * @throws {@link Operations.InvokeAssistantError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  invokeAssistant(
    request: Operations.InvokeAssistantRequest = {},
    options?: RequestOptions,
  ): ApiPromise<InvokeAssistantResponse, Operations.InvokeAssistantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/assistant/invocation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => assistantInvocationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: invokeAssistantResponseSchema },
        errorFactory: Operations.InvokeAssistantError,
      },
      options,
    );
  }

  /**
   * List Asset Relationships
   *
   * @remarks
   * Retrieves a paginated list of asset relationships for an asset. You can use this operation to
   * identify an asset's root asset and all associated assets between that asset and its root.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAssetRelationships2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssetRelationships2(
    request: Operations.ListAssetRelationships2Request,
    options?: RequestOptions,
  ): ApiPromise<ListAssetRelationshipsResponse, Operations.ListAssetRelationships2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/assets/{assetId}/assetRelationships"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetId", value: request.assetId, schema: s.string() }],
        query: [
          { name: "traversalType", value: request.traversalType, schema: traversalTypeSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetRelationshipsResponseSchema },
        errorFactory: Operations.ListAssetRelationships2Error,
      },
      options,
    );
  }

  /**
   * List Composition Relationships
   *
   * @remarks
   * Retrieves a paginated list of composition relationships for an asset model of type
   * COMPONENT_MODEL.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCompositionRelationshipsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCompositionRelationships(
    request: Operations.ListCompositionRelationshipsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCompositionRelationshipsResponse, Operations.ListCompositionRelationshipsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/asset-models/{assetModelId}/composition-relationships"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "assetModelId", value: request.assetModelId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCompositionRelationshipsResponseSchema },
        errorFactory: Operations.ListCompositionRelationshipsError,
      },
      options,
    );
  }

  /**
   * List Computation Model Resolve To Resources
   *
   * @remarks
   * Lists all distinct resources that are resolved from the executed actions of the computation
   * model.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListComputationModelResolveToResourcesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listComputationModelResolveToResources(
    request: Operations.ListComputationModelResolveToResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListComputationModelResolveToResourcesResponse,
    Operations.ListComputationModelResolveToResourcesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/computation-models/{computationModelId}/resolve-to-resources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "computationModelId", value: request.computationModelId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listComputationModelResolveToResourcesResponseSchema },
        errorFactory: Operations.ListComputationModelResolveToResourcesError,
      },
      options,
    );
  }

  /**
   * List Dataset Data Segment Relationships
   *
   * @remarks
   * Retrieves a paginated list of data segment relationships for a session dataset. Use this
   * operation to find the curated datasets that reference data segments of the specified session
   * dataset. Use the nextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListDatasetDataSegmentRelationshipsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatasetDataSegmentRelationships(
    request: Operations.ListDatasetDataSegmentRelationshipsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListDatasetDataSegmentRelationshipsResponse,
    Operations.ListDatasetDataSegmentRelationshipsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datasets/{datasetId}/data-segment-relationships"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datasetId", value: request.datasetId, schema: s.string() }],
        query: [
          { name: "workspaceName", value: request.workspaceName, schema: s.string() },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatasetDataSegmentRelationshipsResponseSchema },
        errorFactory: Operations.ListDatasetDataSegmentRelationshipsError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type DescribeComputationModelExecutionSummaryRequest = {
    /** The ID of the computation model. */
    computationModelId: string;
    /** The type of the resolved resource. */
    resolveToResourceType?: ResolveToResourceType;
    /** The ID of the resolved resource. */
    resolveToResourceId?: string;
  };

  export class DescribeComputationModelExecutionSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeComputationModelExecutionSummaryError> = [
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

  export type GetCaptureDataRequest = {
    /** The name of the workspace that contains the capture source. */
    workspaceName: string;
    body?: WorkspacesGetCaptureDataRequest;
  };

  export class GetCaptureDataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCaptureDataError> = [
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

  export type GetQueryResultsRequest = {
    /** The name of the workspace associated with the query. */
    workspaceName: string;
    /** The unique identifier for the query execution. */
    queryId: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class GetQueryResultsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryResultsError> = [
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

  export type GetSearchResultsRequest = {
    /** The identifier of the search whose results are retrieved. */
    searchId: string;
    /** The name of the workspace the search belongs to. */
    workspaceName: string;
    /**
     * The maximum number of results to return in a single page. Valid range is 1 to 10,000; if
     * omitted, a service-defined default is used.
     */
    maxResults?: number;
    /**
     * The pagination token returned by a previous GetSearchResults call. Provide it to retrieve the
     * next page of results; omit it to retrieve the first page.
     */
    nextToken?: string;
  };

  export class GetSearchResultsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSearchResultsError> = [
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

  export type InvokeAssistantRequest = {
    body?: AssistantInvocationRequest;
  };

  export class InvokeAssistantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InvokeAssistantError> = [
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

  export type ListAssetRelationships2Request = {
    /**
     * The ID of the asset. This can be either the actual ID in UUID format, or else externalId:
     * followed by the external ID, if it has one. For more information, see Referencing objects
     * with external IDs in the IoT SiteWise User Guide.
     */
    assetId: string;
    /**
     * The type of traversal to use to identify asset relationships. Choose the following option:
     * PATH_TO_ROOT – Identify the asset's parent assets up to the root asset. The asset that you
     * specify in assetId is the first result in the list of assetRelationshipSummaries, and the
     * root asset is the last result.
     */
    traversalType: TraversalType;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. */
    maxResults?: number;
  };

  export class ListAssetRelationships2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetRelationships2Error> = [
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

  export type ListCompositionRelationshipsRequest = {
    /**
     * The ID of the asset model. This can be either the actual ID in UUID format, or else
     * externalId: followed by the external ID, if it has one. For more information, see Referencing
     * objects with external IDs in the IoT SiteWise User Guide.
     */
    assetModelId: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListCompositionRelationshipsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCompositionRelationshipsError> = [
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

  export type ListComputationModelResolveToResourcesRequest = {
    /** The ID of the computation model for which to list resolved resources. */
    computationModelId: string;
    /** The token used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results returned for each paginated request. */
    maxResults?: number;
  };

  export class ListComputationModelResolveToResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListComputationModelResolveToResourcesError> = [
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

  export type ListDatasetDataSegmentRelationshipsRequest = {
    /** The ID of the session dataset to list data segment relationships for. */
    datasetId: string;
    /** The name of the workspace that contains the dataset. */
    workspaceName: string;
    /** The maximum number of results to return for each paginated request. Default: 50. */
    maxResults?: number;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
  };

  export class ListDatasetDataSegmentRelationshipsError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetDataSegmentRelationshipsError> = [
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
