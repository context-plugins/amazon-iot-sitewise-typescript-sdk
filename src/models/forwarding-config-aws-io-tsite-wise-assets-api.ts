import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateForwardingConfigSchema, type StateForwardingConfig } from "./state-forwarding-config.js";

export type ForwardingConfigAwsIoTSiteWiseAssetsApi = {
  /** The forwarding state for the given property. */
  state: StateForwardingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forwardingConfigAwsIoTSiteWiseAssetsApiSchema: Schema<ForwardingConfigAwsIoTSiteWiseAssetsApi> =
  s.object<ForwardingConfigAwsIoTSiteWiseAssetsApi>(
    {
      state: stateForwardingConfigSchema,
    },
    { additionalProperties: s.json() },
  );
