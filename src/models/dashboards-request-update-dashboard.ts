import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DashboardsRequestUpdateDashboard = {
  /** A new friendly name for the dashboard. */
  dashboardName: string;
  /** A new description for the dashboard. */
  dashboardDescription?: string;
  /**
   * The new dashboard definition, as specified in a JSON literal. IoT SiteWise Monitor (Classic)
   * see Create dashboards (CLI) IoT SiteWise Monitor (AI-aware) see Create dashboards (CLI) in the
   * IoT SiteWise User Guide
   */
  dashboardDefinition: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardsRequestUpdateDashboardSchema: Schema<DashboardsRequestUpdateDashboard> =
  s.object<DashboardsRequestUpdateDashboard>(
    {
      dashboardName: s.string(),
      dashboardDescription: s.optional(s.string()),
      dashboardDefinition: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
