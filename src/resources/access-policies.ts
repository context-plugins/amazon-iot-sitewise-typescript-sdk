import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessPoliciesRequestUpdateAccessPolicySchema,
  type AccessPoliciesRequestUpdateAccessPolicy,
} from "../models/access-policies-request-update-access-policy.js";
import {
  accessPoliciesRequestSchema,
  type AccessPoliciesRequest,
} from "../models/access-policies-request.js";
import {
  createAccessPolicyResponseSchema,
  type CreateAccessPolicyResponse,
} from "../models/create-access-policy-response.js";
import {
  describeAccessPolicyResponseSchema,
  type DescribeAccessPolicyResponse,
} from "../models/describe-access-policy-response.js";
import { identityTypeSchema, type IdentityType } from "../models/identity-type.js";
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
  listAccessPoliciesResponseSchema,
  type ListAccessPoliciesResponse,
} from "../models/list-access-policies-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { resourceTypeSchema, type ResourceType } from "../models/resource-type.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class AccessPolicies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Access Policy
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Creates an access policy that grants the specified
   * identity (IAM Identity Center user, IAM Identity Center group, or IAM user) access to the
   * specified IoT SiteWise Monitor portal or project resource. Support for access policies that use
   * an SSO Group as the identity is not supported at this time.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicies.CreateAccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAccessPolicy(
    request: AccessPolicies.CreateAccessPolicyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateAccessPolicyResponse, AccessPolicies.CreateAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/access-policies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accessPoliciesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAccessPolicyResponseSchema },
        errorFactory: AccessPolicies.CreateAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Access Policy
   *
   * @remarks
   * Deletes an access policy that grants the specified identity access to the specified IoT
   * SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise
   * Monitor resource.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicies.DeleteAccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAccessPolicy(
    request: AccessPolicies.DeleteAccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AccessPolicies.DeleteAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/access-policies/{accessPolicyId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "accessPolicyId", value: request.accessPolicyId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AccessPolicies.DeleteAccessPolicyError,
      },
      options,
    );
  }

  /**
   * Describe Access Policy
   *
   * @remarks
   * Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor
   * portal or project.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicies.DescribeAccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccessPolicy(
    request: AccessPolicies.DescribeAccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeAccessPolicyResponse, AccessPolicies.DescribeAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/access-policies/{accessPolicyId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "accessPolicyId", value: request.accessPolicyId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAccessPolicyResponseSchema },
        errorFactory: AccessPolicies.DescribeAccessPolicyError,
      },
      options,
    );
  }

  /**
   * List Access Policies
   *
   * @remarks
   * Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an
   * IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or
   * project).
   *
   * @returns Success
   *
   * @throws {@link AccessPolicies.ListAccessPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccessPolicies(
    request: AccessPolicies.ListAccessPoliciesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAccessPoliciesResponse, AccessPolicies.ListAccessPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/access-policies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "identityType",
            value: request.identityType,
            schema: s.optional(s.lazy(() => identityTypeSchema)),
          },
          { name: "identityId", value: request.identityId, schema: s.optional(s.string()) },
          {
            name: "resourceType",
            value: request.resourceType,
            schema: s.optional(s.lazy(() => resourceTypeSchema)),
          },
          { name: "resourceId", value: request.resourceId, schema: s.optional(s.string()) },
          { name: "iamArn", value: request.iamArn, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAccessPoliciesResponseSchema },
        errorFactory: AccessPolicies.ListAccessPoliciesError,
      },
      options,
    );
  }

  /**
   * Update Access Policy
   *
   * @remarks
   * The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7,
   * 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date.
   * Existing customers can continue to use the service as normal. For more information, see IoT
   * SiteWise Monitor availability change. Updates an existing access policy that specifies an
   * identity's access to an IoT SiteWise Monitor portal or project resource.
   *
   * @returns Success
   *
   * @throws {@link AccessPolicies.UpdateAccessPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAccessPolicy(
    request: AccessPolicies.UpdateAccessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AccessPolicies.UpdateAccessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/access-policies/{accessPolicyId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "accessPolicyId", value: request.accessPolicyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accessPoliciesRequestUpdateAccessPolicySchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AccessPolicies.UpdateAccessPolicyError,
      },
      options,
    );
  }
}

export namespace AccessPolicies {
  export type CreateAccessPolicyRequest = {
    body?: AccessPoliciesRequest;
  };

  export class CreateAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessPolicyError> = [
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

  export type DeleteAccessPolicyRequest = {
    /** The ID of the access policy to be deleted. */
    accessPolicyId: string;
    /**
     * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
     * request. Don't reuse this client token if a new idempotent request is required.
     */
    clientToken?: string;
  };

  export class DeleteAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessPolicyError> = [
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

  export type DescribeAccessPolicyRequest = {
    /** The ID of the access policy. */
    accessPolicyId: string;
  };

  export class DescribeAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccessPolicyError> = [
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

  export type ListAccessPoliciesRequest = {
    /**
     * The type of identity (IAM Identity Center user, IAM Identity Center group, or IAM user). This
     * parameter is required if you specify identityId.
     */
    identityType?: IdentityType;
    /**
     * The ID of the identity. This parameter is required if you specify USER or GROUP for
     * identityType.
     */
    identityId?: string;
    /**
     * The type of resource (portal or project). This parameter is required if you specify
     * resourceId.
     */
    resourceType?: ResourceType;
    /** The ID of the resource. This parameter is required if you specify resourceType. */
    resourceId?: string;
    /**
     * The ARN of the IAM user. For more information, see IAM ARNs in the IAM User Guide. This
     * parameter is required if you specify IAM for identityType.
     */
    iamArn?: string;
    /** The token to be used for the next set of paginated results. */
    nextToken?: string;
    /** The maximum number of results to return for each paginated request. Default: 50 */
    maxResults?: number;
  };

  export class ListAccessPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccessPoliciesError> = [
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

  export type UpdateAccessPolicyRequest = {
    /** The ID of the access policy. */
    accessPolicyId: string;
    body?: AccessPoliciesRequestUpdateAccessPolicy;
  };

  export class UpdateAccessPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAccessPolicyError> = [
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
