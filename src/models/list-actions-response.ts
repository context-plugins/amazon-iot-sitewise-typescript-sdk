import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSummarySchema, type ActionSummary } from "./action-summary.js";

export type ListActionsResponse = {
  /** A list that summarizes the actions associated with the specified asset. */
  actionSummaries: ActionSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActionsResponseSchema: Schema<ListActionsResponse> = s.object<ListActionsResponse>(
  {
    actionSummaries: s.array(s.lazy(() => actionSummarySchema)),
    nextToken: s.string(),
  },
  { additionalProperties: s.json() },
);
