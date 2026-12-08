import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPolicySummarySchema, type AccessPolicySummary } from "./access-policy-summary.js";

export type ListAccessPoliciesResponse = {
  /** A list that summarizes each access policy. */
  accessPolicySummaries: AccessPolicySummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccessPoliciesResponseSchema: Schema<ListAccessPoliciesResponse> =
  s.object<ListAccessPoliciesResponse>(
    {
      accessPolicySummaries: s.array(s.lazy(() => accessPolicySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
