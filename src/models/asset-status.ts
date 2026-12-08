import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { stateAssetStatusSchema, type StateAssetStatus } from "./state-asset-status.js";

export type AssetStatus = {
  /** The current status of the asset. */
  state: StateAssetStatus;
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetStatusSchema: Schema<AssetStatus> = s.object<AssetStatus>(
  {
    state: stateAssetStatusSchema,
    error: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
