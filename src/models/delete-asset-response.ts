import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetStatusSchema, type AssetStatus } from "./asset-status.js";

export type DeleteAssetResponse = {
  /** The ID of the asset. */
  assetId?: string;
  assetStatus: AssetStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAssetResponseSchema: Schema<DeleteAssetResponse> = s.object<DeleteAssetResponse>(
  {
    assetId: s.optional(s.string()),
    assetStatus: assetStatusSchema,
  },
  { additionalProperties: s.json() },
);
