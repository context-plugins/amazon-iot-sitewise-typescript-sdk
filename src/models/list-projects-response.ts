import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectSummarySchema, type ProjectSummary } from "./project-summary.js";

export type ListProjectsResponse = {
  /** A list that summarizes each project in the portal. */
  projectSummaries: ProjectSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectsResponseSchema: Schema<ListProjectsResponse> = s.object<ListProjectsResponse>(
  {
    projectSummaries: s.array(s.lazy(() => projectSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
