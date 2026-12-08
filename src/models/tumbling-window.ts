import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TumblingWindow = {
  /**
   * The time interval for the tumbling window. The interval time must be between 1 minute and 1
   * week. IoT SiteWise computes the 1w interval the end of Sunday at midnight each week (UTC), the
   * 1d interval at the end of each day at midnight (UTC), the 1h interval at the end of each hour,
   * and so on. When IoT SiteWise aggregates data points for metric computations, the start of each
   * interval is exclusive and the end of each interval is inclusive. IoT SiteWise places the
   * computed data point at the end of the interval.
   */
  interval: string;
  /**
   * The offset for the tumbling window. The offset parameter accepts the following: The offset
   * time. For example, if you specify 18h for offset and 1d for interval, IoT SiteWise aggregates
   * data in one of the following ways: If you create the metric before or at 6 PM (UTC), you get
   * the first aggregation result at 6 PM (UTC) on the day when you create the metric. If you create
   * the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.
   * The ISO 8601 format. For example, if you specify PT18H for offset and 1d for interval, IoT
   * SiteWise aggregates data in one of the fo
   */
  offset?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tumblingWindowSchema: Schema<TumblingWindow> = s.object<TumblingWindow>(
  {
    interval: s.string(),
    offset: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
