import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationErrorDetailsSchema,
  type ConfigurationErrorDetails,
} from "./configuration-error-details.js";
import {
  stateAwsIoTSiteWiseConfigurationApiSchema,
  type StateAwsIoTSiteWiseConfigurationApi,
} from "./state-aws-io-tsite-wise-configuration-api.js";

export type ConfigurationStatus = {
  /** The current state of the configuration. */
  state: StateAwsIoTSiteWiseConfigurationApi;
  error?: ConfigurationErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationStatusSchema: Schema<ConfigurationStatus> = s.object<ConfigurationStatus>(
  {
    state: stateAwsIoTSiteWiseConfigurationApiSchema,
    error: s.optional(s.lazy(() => configurationErrorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
