import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Trace = {
  /** The cited text from the data source. */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traceSchema: Schema<Trace> = s.object<Trace>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
