import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { levelSchema, type Level } from "./level.js";

export type LoggingOptionsModel = {
  /** The IoT SiteWise logging verbosity level. */
  level: Level;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingOptionsModelSchema: Schema<LoggingOptionsModel> = s.object<LoggingOptionsModel>(
  {
    level: levelSchema,
  },
  { additionalProperties: s.json() },
);
