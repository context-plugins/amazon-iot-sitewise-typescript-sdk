import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DashboardsRequest = {
  /** The ID of the project in which to create the dashboard. */
  projectId: string;
  /** A friendly name for the dashboard. */
  dashboardName: string;
  /** A description for the dashboard. */
  dashboardDescription?: string;
  /**
   * The dashboard definition specified in a JSON literal. IoT SiteWise Monitor (Classic) see Create
   * dashboards (CLI) IoT SiteWise Monitor (AI-aware) see Create dashboards (CLI) in the IoT
   * SiteWise User Guide
   */
  dashboardDefinition: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that contain metadata for the dashboard. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardsRequestSchema: Schema<DashboardsRequest> = s.object<DashboardsRequest>(
  {
    projectId: s.string(),
    dashboardName: s.string(),
    dashboardDescription: s.optional(s.string()),
    dashboardDefinition: s.string(),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
