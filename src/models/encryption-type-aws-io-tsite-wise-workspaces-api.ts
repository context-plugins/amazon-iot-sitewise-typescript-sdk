import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption used for the workspace. */
export const EncryptionTypeAwsIoTSiteWiseWorkspacesApi = {
  SitewiseDefaultEncryption: "SITEWISE_DEFAULT_ENCRYPTION",
  KmsBasedEncryption: "KMS_BASED_ENCRYPTION",
} as const;
export type EncryptionTypeAwsIoTSiteWiseWorkspacesApi =
  | (typeof EncryptionTypeAwsIoTSiteWiseWorkspacesApi)[keyof typeof EncryptionTypeAwsIoTSiteWiseWorkspacesApi]
  | (string & {});

export const encryptionTypeAwsIoTSiteWiseWorkspacesApiSchema: EnumSchema<EncryptionTypeAwsIoTSiteWiseWorkspacesApi> =
  s.enumOf<EncryptionTypeAwsIoTSiteWiseWorkspacesApi>(EncryptionTypeAwsIoTSiteWiseWorkspacesApi);
