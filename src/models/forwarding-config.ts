import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsIoTSiteWiseAssetModelsApiSchema,
  type StateAwsIoTSiteWiseAssetModelsApi,
} from "./state-aws-io-tsite-wise-asset-models-api.js";

export type ForwardingConfig = {
  /** The forwarding state for the given property. */
  state: StateAwsIoTSiteWiseAssetModelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forwardingConfigSchema: Schema<ForwardingConfig> = s.object<ForwardingConfig>(
  {
    state: stateAwsIoTSiteWiseAssetModelsApiSchema,
  },
  { additionalProperties: s.json() },
);
