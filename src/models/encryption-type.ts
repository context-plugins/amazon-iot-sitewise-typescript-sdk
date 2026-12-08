import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of encryption used for the encryption configuration. */
export const EncryptionType = {
  SitewiseDefaultEncryption: "SITEWISE_DEFAULT_ENCRYPTION",
  KmsBasedEncryption: "KMS_BASED_ENCRYPTION",
} as const;
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType] | (string & {});

export const encryptionTypeSchema: EnumSchema<EncryptionType> = s.enumOf<EncryptionType>(EncryptionType);
