import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartPipelineExecutionResponse = {
  /** The unique identifier of the created pipeline execution. */
  pipelineExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startPipelineExecutionResponseSchema: Schema<StartPipelineExecutionResponse> =
  s.object<StartPipelineExecutionResponse>(
    {
      pipelineExecutionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
