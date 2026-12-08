import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dashboardSummarySchema, type DashboardSummary } from "./dashboard-summary.js";

export type ListDashboardsResponse = {
  /** A list that summarizes each dashboard in the project. */
  dashboardSummaries: DashboardSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDashboardsResponseSchema: Schema<ListDashboardsResponse> = s.object<ListDashboardsResponse>(
  {
    dashboardSummaries: s.array(s.lazy(() => dashboardSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
