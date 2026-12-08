import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type SessionConfig = {
  sessionStartTimestamp: TimeInNanos;
  sessionEndTimestamp: TimeInNanos;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionConfigSchema: Schema<SessionConfig> = s.object<SessionConfig>(
  {
    sessionStartTimestamp: timeInNanosSchema,
    sessionEndTimestamp: timeInNanosSchema,
  },
  { additionalProperties: s.json() },
);
