import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalSummarySchema, type PortalSummary } from "./portal-summary.js";

export type ListPortalsResponse = {
  /** A list that summarizes each portal. */
  portalSummaries?: PortalSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPortalsResponseSchema: Schema<ListPortalsResponse> = s.object<ListPortalsResponse>(
  {
    portalSummaries: s.optional(s.array(s.lazy(() => portalSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
