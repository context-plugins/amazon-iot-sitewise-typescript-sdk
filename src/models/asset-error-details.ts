import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetErrorDetails = {
  /** The ID of the asset, in UUID format. */
  assetId: string;
  /** The error code. @default "INTERNAL_FAILURE" */
  code?: "INTERNAL_FAILURE";
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetErrorDetailsSchema: Schema<AssetErrorDetails> = s.object<AssetErrorDetails>(
  {
    assetId: s.string(),
    code: s.defaulted(s.literal("INTERNAL_FAILURE"), "INTERNAL_FAILURE"),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
