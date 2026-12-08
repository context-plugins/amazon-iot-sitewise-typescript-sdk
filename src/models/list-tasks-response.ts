import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskSummarySchema, type TaskSummary } from "./task-summary.js";

export type ListTasksResponse = {
  /** A list that summarizes each task in the workspace. */
  taskSummaries: TaskSummary[];
  /** The token to be used for the next set of paginated results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTasksResponseSchema: Schema<ListTasksResponse> = s.object<ListTasksResponse>(
  {
    taskSummaries: s.array(s.lazy(() => taskSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
