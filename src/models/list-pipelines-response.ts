import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineSummarySchema, type PipelineSummary } from "./pipeline-summary.js";

export type ListPipelinesResponse = {
  /** A list that summarizes each pipeline in the workspace. */
  pipelineSummaries: PipelineSummary[];
  /** The token to be used for the next set of paginated results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelinesResponseSchema: Schema<ListPipelinesResponse> = s.object<ListPipelinesResponse>(
  {
    pipelineSummaries: s.array(s.lazy(() => pipelineSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
