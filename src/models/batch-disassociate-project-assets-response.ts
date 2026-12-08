import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetErrorDetailsSchema, type AssetErrorDetails } from "./asset-error-details.js";

export type BatchDisassociateProjectAssetsResponse = {
  /** A list of associated error information, if any. */
  errors?: AssetErrorDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateProjectAssetsResponseSchema: Schema<BatchDisassociateProjectAssetsResponse> =
  s.object<BatchDisassociateProjectAssetsResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => assetErrorDetailsSchema))),
    },
    { additionalProperties: s.json() },
  );
