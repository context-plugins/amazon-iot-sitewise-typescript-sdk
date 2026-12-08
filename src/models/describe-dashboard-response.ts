import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDashboardResponse = {
  /** The ID of the dashboard. */
  dashboardId: string;
  /**
   * The ARN of the dashboard, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}
   */
  dashboardArn: string;
  /** The name of the dashboard. */
  dashboardName: string;
  /** The ID of the project that the dashboard is in. */
  projectId: string;
  /** The dashboard's description. */
  dashboardDescription?: string;
  /**
   * The dashboard's definition JSON literal. For detailed information, see Creating dashboards
   * (CLI) in the IoT SiteWise User Guide.
   */
  dashboardDefinition: string;
  /** The date the dashboard was created, in Unix epoch time. */
  dashboardCreationDate: Date;
  /** The date the dashboard was last updated, in Unix epoch time. */
  dashboardLastUpdateDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDashboardResponseSchema: Schema<DescribeDashboardResponse> =
  s.object<DescribeDashboardResponse>(
    {
      dashboardId: s.string(),
      dashboardArn: s.string(),
      dashboardName: s.string(),
      projectId: s.string(),
      dashboardDescription: s.optional(s.string()),
      dashboardDefinition: s.string(),
      dashboardCreationDate: s.dateTime(),
      dashboardLastUpdateDate: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
