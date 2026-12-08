import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsIoTSiteWiseCancelApiSchema,
  type StateAwsIoTSiteWiseCancelApi,
} from "./state-aws-io-tsite-wise-cancel-api.js";

export type CancelPipelineExecutionResponse = {
  /** The current execution state of the pipeline. Can only be CANCELLING or CANCELLED. */
  state: StateAwsIoTSiteWiseCancelApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelPipelineExecutionResponseSchema: Schema<CancelPipelineExecutionResponse> =
  s.object<CancelPipelineExecutionResponse>(
    {
      state: stateAwsIoTSiteWiseCancelApiSchema,
    },
    { additionalProperties: s.json() },
  );
