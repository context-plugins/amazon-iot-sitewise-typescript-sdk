import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type TrimSettings = {
  startTime: TimeInNanos;
  endTime: TimeInNanos;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trimSettingsSchema: Schema<TrimSettings> = s.object<TrimSettings>(
  {
    startTime: timeInNanosSchema,
    endTime: timeInNanosSchema,
  },
  { additionalProperties: s.json() },
);
