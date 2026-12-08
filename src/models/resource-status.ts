import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceErrorSchema, type ResourceError } from "./resource-error.js";
import {
  stateAwsIoTSiteWisePipelinesApiSchema,
  type StateAwsIoTSiteWisePipelinesApi,
} from "./state-aws-io-tsite-wise-pipelines-api.js";

export type ResourceStatus = {
  error?: ResourceError;
  /** The current status of the resource. */
  state?: StateAwsIoTSiteWisePipelinesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStatusSchema: Schema<ResourceStatus> = s.object<ResourceStatus>(
  {
    error: s.optional(s.lazy(() => resourceErrorSchema)),
    state: s.optional(s.lazy(() => stateAwsIoTSiteWisePipelinesApiSchema)),
  },
  { additionalProperties: s.json() },
);
