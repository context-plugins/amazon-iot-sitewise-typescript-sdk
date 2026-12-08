import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationStatusSchema, type ConfigurationStatus } from "./configuration-status.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type PutDefaultEncryptionConfigurationResponse = {
  /** The type of encryption used for the encryption configuration. */
  encryptionType: EncryptionType;
  /** The Key ARN of the KMS key used for KMS encryption if you use KMS_BASED_ENCRYPTION. */
  kmsKeyArn?: string;
  configurationStatus: ConfigurationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDefaultEncryptionConfigurationResponseSchema: Schema<PutDefaultEncryptionConfigurationResponse> =
  s.object<PutDefaultEncryptionConfigurationResponse>(
    {
      encryptionType: encryptionTypeSchema,
      kmsKeyArn: s.optional(s.string()),
      configurationStatus: configurationStatusSchema,
    },
    { additionalProperties: s.json() },
  );
