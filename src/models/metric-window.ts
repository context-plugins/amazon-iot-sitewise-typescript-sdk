import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tumblingWindowSchema, type TumblingWindow } from "./tumbling-window.js";

export type MetricWindow = {
  tumbling?: TumblingWindow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricWindowSchema: Schema<MetricWindow> = s.object<MetricWindow>(
  {
    tumbling: s.optional(s.lazy(() => tumblingWindowSchema)),
  },
  { additionalProperties: s.json() },
);
