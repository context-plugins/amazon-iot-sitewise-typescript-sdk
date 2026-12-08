import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewaySummarySchema, type GatewaySummary } from "./gateway-summary.js";

export type ListGatewaysResponse = {
  /** A list that summarizes each gateway. */
  gatewaySummaries: GatewaySummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewaysResponseSchema: Schema<ListGatewaysResponse> = s.object<ListGatewaysResponse>(
  {
    gatewaySummaries: s.array(s.lazy(() => gatewaySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
