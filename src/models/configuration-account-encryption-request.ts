import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type ConfigurationAccountEncryptionRequest = {
  /** The type of encryption used for the encryption configuration. */
  encryptionType: EncryptionType;
  /**
   * The Key ID of the customer managed key used for KMS encryption. This is required if you use
   * KMS_BASED_ENCRYPTION.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationAccountEncryptionRequestSchema: Schema<ConfigurationAccountEncryptionRequest> =
  s.object<ConfigurationAccountEncryptionRequest>(
    {
      encryptionType: encryptionTypeSchema,
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
