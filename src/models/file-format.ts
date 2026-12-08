import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { csvSchema, type Csv } from "./csv.js";

export type FileFormat = {
  csv?: Csv;
  parquet?: Record<string, unknown>;
  mp4?: Record<string, unknown>;
  annotation?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileFormatSchema: Schema<FileFormat> = s.object<FileFormat>(
  {
    csv: s.optional(s.lazy(() => csvSchema)),
    parquet: s.optional(s.record(s.string(), s.unknown())),
    mp4: s.optional(s.record(s.string(), s.unknown())),
    annotation: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
