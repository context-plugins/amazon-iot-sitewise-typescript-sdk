import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportErrorReportLocation = {
  /** The S3 URI prefix for the error report. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportErrorReportLocationSchema: Schema<ExportErrorReportLocation> =
  s.object<ExportErrorReportLocation>(
    {
      s3Uri: s.string(),
    },
    { additionalProperties: s.json() },
  );
