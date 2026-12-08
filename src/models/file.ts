import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatSchema, type FileFormat } from "./file-format.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type File = {
  /** The name of the Amazon S3 bucket from which data is imported. */
  bucket: string;
  /**
   * The key of the Amazon S3 object that contains your data. Each object has a key that is a unique
   * identifier. Each object has exactly one key.
   */
  key: string;
  /**
   * The version ID to identify a specific version of the Amazon S3 object that contains your data.
   */
  versionId?: string;
  /** The alias associated with the file's time series. */
  alias?: string;
  startTime?: TimeInNanos;
  fileFormat?: FileFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSchema: Schema<File> = s.object<File>(
  {
    bucket: s.string(),
    key: s.string(),
    versionId: s.optional(s.string()),
    alias: s.optional(s.string()),
    startTime: s.optional(s.lazy(() => timeInNanosSchema)),
    fileFormat: s.optional(s.lazy(() => fileFormatSchema)),
  },
  { additionalProperties: s.json() },
);
