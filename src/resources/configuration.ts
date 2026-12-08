import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  configurationAccountEncryptionRequestSchema,
  type ConfigurationAccountEncryptionRequest,
} from "../models/configuration-account-encryption-request.js";
import {
  configurationAccountStorageRequestSchema,
  type ConfigurationAccountStorageRequest,
} from "../models/configuration-account-storage-request.js";
import {
  conflictingOperationExceptionSchema,
  type ConflictingOperationException,
} from "../models/conflicting-operation-exception.js";
import {
  describeDefaultEncryptionConfigurationResponseSchema,
  type DescribeDefaultEncryptionConfigurationResponse,
} from "../models/describe-default-encryption-configuration-response.js";
import {
  describeStorageConfigurationResponseSchema,
  type DescribeStorageConfigurationResponse,
} from "../models/describe-storage-configuration-response.js";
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
  putDefaultEncryptionConfigurationResponseSchema,
  type PutDefaultEncryptionConfigurationResponse,
} from "../models/put-default-encryption-configuration-response.js";
import {
  putStorageConfigurationResponseSchema,
  type PutStorageConfigurationResponse,
} from "../models/put-storage-configuration-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Configuration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Default Encryption Configuration
   *
   * @remarks
   * Retrieves information about the default encryption configuration for the Amazon Web Services
   * account in the default or specified Region. For more information, see Key management in the IoT
   * SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Configuration.DescribeDefaultEncryptionConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDefaultEncryptionConfiguration(
    options?: RequestOptions,
  ): ApiPromise<
    DescribeDefaultEncryptionConfigurationResponse,
    Configuration.DescribeDefaultEncryptionConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/configuration/account/encryption"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDefaultEncryptionConfigurationResponseSchema },
        errorFactory: Configuration.DescribeDefaultEncryptionConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Storage Configuration
   *
   * @remarks
   * Retrieves information about the storage configuration for IoT SiteWise.
   *
   * @returns Success
   *
   * @throws {@link Configuration.DescribeStorageConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStorageConfiguration(
    options?: RequestOptions,
  ): ApiPromise<DescribeStorageConfigurationResponse, Configuration.DescribeStorageConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/configuration/account/storage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeStorageConfigurationResponseSchema },
        errorFactory: Configuration.DescribeStorageConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Default Encryption Configuration
   *
   * @remarks
   * Sets the default encryption configuration for the Amazon Web Services account. For more
   * information, see Key management in the IoT SiteWise User Guide.
   *
   * @returns Success
   *
   * @throws {@link Configuration.PutDefaultEncryptionConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putDefaultEncryptionConfiguration(
    request: Configuration.PutDefaultEncryptionConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    PutDefaultEncryptionConfigurationResponse,
    Configuration.PutDefaultEncryptionConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/configuration/account/encryption"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configurationAccountEncryptionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putDefaultEncryptionConfigurationResponseSchema },
        errorFactory: Configuration.PutDefaultEncryptionConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Storage Configuration
   *
   * @remarks
   * Configures storage settings for IoT SiteWise.
   *
   * @returns Success
   *
   * @throws {@link Configuration.PutStorageConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotSitewiseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putStorageConfiguration(
    request: Configuration.PutStorageConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutStorageConfigurationResponse, Configuration.PutStorageConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/configuration/account/storage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configurationAccountStorageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putStorageConfigurationResponseSchema },
        errorFactory: Configuration.PutStorageConfigurationError,
      },
      options,
    );
  }
}

export namespace Configuration {
  export class DescribeDefaultEncryptionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDefaultEncryptionConfigurationError> = [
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

  export class DescribeStorageConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStorageConfigurationError> = [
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

  export type PutDefaultEncryptionConfigurationRequest = {
    body?: ConfigurationAccountEncryptionRequest;
  };

  export class PutDefaultEncryptionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDefaultEncryptionConfigurationError> = [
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

  export type PutStorageConfigurationRequest = {
    body?: ConfigurationAccountStorageRequest;
  };

  export class PutStorageConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictingOperationException", ConflictingOperationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutStorageConfigurationError> = [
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
