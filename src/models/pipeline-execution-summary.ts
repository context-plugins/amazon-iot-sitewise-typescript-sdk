import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineExecutionStatusSchema, type PipelineExecutionStatus } from "./pipeline-execution-status.js";

export type PipelineExecutionSummary = {
  /** The unique identifier of the pipeline execution. */
  pipelineExecutionId: string;
  /** The pipeline version this execution ran against. */
  pipelineVersion: string;
  status: PipelineExecutionStatus;
  /** Scheduling priority for the execution. When not specified, defaults to lowest priority. */
  executionPriority?: number;
  /** The time the pipeline execution started, in Unix epoch time. */
  startTime?: Date;
  /** The time the pipeline execution completed, in Unix epoch time. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineExecutionSummarySchema: Schema<PipelineExecutionSummary> =
  s.object<PipelineExecutionSummary>(
    {
      pipelineExecutionId: s.string(),
      pipelineVersion: s.string(),
      status: pipelineExecutionStatusSchema,
      executionPriority: s.optional(s.int()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
