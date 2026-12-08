import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import {
  stateAwsIoTSiteWiseComputationModelsApiSchema,
  type StateAwsIoTSiteWiseComputationModelsApi,
} from "./state-aws-io-tsite-wise-computation-models-api.js";

export type ComputationModelStatus = {
  /** The current state of the computation model. */
  state: StateAwsIoTSiteWiseComputationModelsApi;
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelStatusSchema: Schema<ComputationModelStatus> = s.object<ComputationModelStatus>(
  {
    state: stateAwsIoTSiteWiseComputationModelsApiSchema,
    error: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
