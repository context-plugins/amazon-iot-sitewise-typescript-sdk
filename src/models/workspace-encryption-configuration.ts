import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeWorkspaceEncryptionConfigurationSchema,
  type EncryptionTypeWorkspaceEncryptionConfiguration,
} from "./encryption-type-workspace-encryption-configuration.js";

export type WorkspaceEncryptionConfiguration = {
  /**
   * The encryption scheme for the workspace. SITEWISE_DEFAULT_ENCRYPTION encrypts data with the IoT
   * SiteWise default key. KMS_BASED_ENCRYPTION encrypts data with the customer managed KMS key
   * identified by kmsKeyId.
   */
  encryptionType: EncryptionTypeWorkspaceEncryptionConfiguration;
  /**
   * The customer managed KMS key used when encryptionType is KMS_BASED_ENCRYPTION. Accepts a key
   * ID, key ARN, or key alias. Required for KMS_BASED_ENCRYPTION; must be omitted for
   * SITEWISE_DEFAULT_ENCRYPTION. After a workspace's customer managed key configuration becomes
   * active, the key can't be changed.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceEncryptionConfigurationSchema: Schema<WorkspaceEncryptionConfiguration> =
  s.object<WorkspaceEncryptionConfiguration>(
    {
      encryptionType: encryptionTypeWorkspaceEncryptionConfigurationSchema,
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
