import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption scheme for the workspace. SITEWISE_DEFAULT_ENCRYPTION encrypts data with the IoT
 * SiteWise default key. KMS_BASED_ENCRYPTION encrypts data with the customer managed KMS key
 * identified by kmsKeyId.
 */
export const EncryptionTypeWorkspaceEncryptionConfiguration = {
  SitewiseDefaultEncryption: "SITEWISE_DEFAULT_ENCRYPTION",
  KmsBasedEncryption: "KMS_BASED_ENCRYPTION",
} as const;
export type EncryptionTypeWorkspaceEncryptionConfiguration =
  | (typeof EncryptionTypeWorkspaceEncryptionConfiguration)[keyof typeof EncryptionTypeWorkspaceEncryptionConfiguration]
  | (string & {});

export const encryptionTypeWorkspaceEncryptionConfigurationSchema: EnumSchema<EncryptionTypeWorkspaceEncryptionConfiguration> =
  s.enumOf<EncryptionTypeWorkspaceEncryptionConfiguration>(EncryptionTypeWorkspaceEncryptionConfiguration);
