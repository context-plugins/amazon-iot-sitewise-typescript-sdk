import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type TimeInterval = {
  startTime: TimeInNanos;
  endTime: TimeInNanos;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeIntervalSchema: Schema<TimeInterval> = s.object<TimeInterval>(
  {
    startTime: timeInNanosSchema,
    endTime: timeInNanosSchema,
  },
  { additionalProperties: s.json() },
);
