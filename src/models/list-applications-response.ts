import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSummarySchema, type ApplicationSummary } from "./application-summary.js";

export type ListApplicationsResponse = {
  /** Next Page Token */
  nextToken?: string;
  /** List of applications */
  applications: ApplicationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApplicationsResponseSchema: Schema<ListApplicationsResponse> =
  s.object<ListApplicationsResponse>(
    {
      nextToken: s.optional(s.string()),
      applications: s.array(s.lazy(() => applicationSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
