import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDashboardResponse = {
  /** The ID of the dashboard. */
  dashboardId: string;
  /**
   * The ARN of the dashboard, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}
   */
  dashboardArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDashboardResponseSchema: Schema<CreateDashboardResponse> =
  s.object<CreateDashboardResponse>(
    {
      dashboardId: s.string(),
      dashboardArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
