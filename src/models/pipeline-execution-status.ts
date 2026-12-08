import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineExecutionStateDetailsSchema,
  type PipelineExecutionStateDetails,
} from "./pipeline-execution-state-details.js";
import {
  statePipelineExecutionStatusSchema,
  type StatePipelineExecutionStatus,
} from "./state-pipeline-execution-status.js";

export type PipelineExecutionStatus = {
  /** Current state of the pipeline execution. */
  state: StatePipelineExecutionStatus;
  stateDetails?: PipelineExecutionStateDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineExecutionStatusSchema: Schema<PipelineExecutionStatus> =
  s.object<PipelineExecutionStatus>(
    {
      state: statePipelineExecutionStatusSchema,
      stateDetails: s.optional(s.lazy(() => pipelineExecutionStateDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
