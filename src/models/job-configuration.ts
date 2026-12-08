import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatSchema, type FileFormat } from "./file-format.js";

export type JobConfiguration = {
  fileFormat?: FileFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobConfigurationSchema: Schema<JobConfiguration> = s.object<JobConfiguration>(
  {
    fileFormat: s.optional(s.lazy(() => fileFormatSchema)),
  },
  { additionalProperties: s.json() },
);
