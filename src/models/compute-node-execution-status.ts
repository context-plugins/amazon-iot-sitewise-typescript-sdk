import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computeNodeExecutionStateDetailsSchema,
  type ComputeNodeExecutionStateDetails,
} from "./compute-node-execution-state-details.js";
import {
  stateAwsIoTSiteWiseExecutionsApiSchema,
  type StateAwsIoTSiteWiseExecutionsApi,
} from "./state-aws-io-tsite-wise-executions-api.js";

export type ComputeNodeExecutionStatus = {
  /** Current state of the compute node execution. */
  state: StateAwsIoTSiteWiseExecutionsApi;
  stateDetails?: ComputeNodeExecutionStateDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeNodeExecutionStatusSchema: Schema<ComputeNodeExecutionStatus> =
  s.object<ComputeNodeExecutionStatus>(
    {
      state: stateAwsIoTSiteWiseExecutionsApiSchema,
      stateDetails: s.optional(s.lazy(() => computeNodeExecutionStateDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
