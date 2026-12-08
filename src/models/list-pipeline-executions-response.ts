import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelineExecutionSummarySchema,
  type PipelineExecutionSummary,
} from "./pipeline-execution-summary.js";

export type ListPipelineExecutionsResponse = {
  /** A list that summarizes each pipeline execution. */
  pipelineExecutionSummaries: PipelineExecutionSummary[];
  /** The token to be used for the next set of paginated results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelineExecutionsResponseSchema: Schema<ListPipelineExecutionsResponse> =
  s.object<ListPipelineExecutionsResponse>(
    {
      pipelineExecutionSummaries: s.array(s.lazy(() => pipelineExecutionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
