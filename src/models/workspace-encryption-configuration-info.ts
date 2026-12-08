import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeAwsIoTSiteWiseWorkspacesApiSchema,
  type EncryptionTypeAwsIoTSiteWiseWorkspacesApi,
} from "./encryption-type-aws-io-tsite-wise-workspaces-api.js";

export type WorkspaceEncryptionConfigurationInfo = {
  /** The type of encryption used for the workspace. */
  encryptionType: EncryptionTypeAwsIoTSiteWiseWorkspacesApi;
  /**
   * The key ARN of the KMS key used for KMS encryption if encryptionType is KMS_BASED_ENCRYPTION.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceEncryptionConfigurationInfoSchema: Schema<WorkspaceEncryptionConfigurationInfo> =
  s.object<WorkspaceEncryptionConfigurationInfo>(
    {
      encryptionType: encryptionTypeAwsIoTSiteWiseWorkspacesApiSchema,
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
