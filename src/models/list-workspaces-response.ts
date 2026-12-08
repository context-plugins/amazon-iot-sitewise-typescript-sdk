import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSummarySchema, type WorkspaceSummary } from "./workspace-summary.js";

export type ListWorkspacesResponse = {
  /** A list that summarizes each workspace. */
  workspaceSummaries: WorkspaceSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspacesResponseSchema: Schema<ListWorkspacesResponse> = s.object<ListWorkspacesResponse>(
  {
    workspaceSummaries: s.array(s.lazy(() => workspaceSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
