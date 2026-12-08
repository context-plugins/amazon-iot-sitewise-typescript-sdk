import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codePipelineExecutionStateDetailsSchema,
  type CodePipelineExecutionStateDetails,
} from "./code-pipeline-execution-state-details.js";
import { detailedPipelineErrorSchema, type DetailedPipelineError } from "./detailed-pipeline-error.js";

export type PipelineExecutionStateDetails = {
  /** Classification of the failure. Present when the execution failed. */
  code?: CodePipelineExecutionStateDetails;
  /**
   * Human-readable description of the outcome. For a failed execution, this describes why it
   * failed; for a cancelled execution, this is the reason you supplied when calling
   * CancelPipelineExecution.
   */
  message: string;
  /**
   * Per-step error entries to help diagnose a failed execution. Present when the execution failed.
   */
  details?: DetailedPipelineError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineExecutionStateDetailsSchema: Schema<PipelineExecutionStateDetails> =
  s.object<PipelineExecutionStateDetails>(
    {
      code: s.optional(s.lazy(() => codePipelineExecutionStateDetailsSchema)),
      message: s.string(),
      details: s.optional(s.array(s.lazy(() => detailedPipelineErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
