import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { stateSchema, type State } from "./state.js";

export type AssetModelStatus = {
  /** The current state of the asset model. */
  state: State;
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelStatusSchema: Schema<AssetModelStatus> = s.object<AssetModelStatus>(
  {
    state: stateSchema,
    error: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
