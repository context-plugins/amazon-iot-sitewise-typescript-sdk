import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DashboardSummary = {
  /** The ID of the dashboard. */
  id: string;
  /** The name of the dashboard */
  name: string;
  /** The dashboard's description. */
  description?: string;
  /** The date the dashboard was created, in Unix epoch time. */
  creationDate?: Date;
  /** The date the dashboard was last updated, in Unix epoch time. */
  lastUpdateDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardSummarySchema: Schema<DashboardSummary> = s.object<DashboardSummary>(
  {
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastUpdateDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
