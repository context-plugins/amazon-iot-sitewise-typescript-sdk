import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorReportLocation = {
  /**
   * The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.
   */
  bucket: string;
  /**
   * Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3
   * object has a key that is its unique identifier in the bucket. Each object in a bucket has
   * exactly one key. The prefix must end with a forward slash (/). For more information, see
   * Organizing objects using prefixes in the Amazon Simple Storage Service User Guide.
   */
  prefix: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorReportLocationSchema: Schema<ErrorReportLocation> = s.object<ErrorReportLocation>(
  {
    bucket: s.string(),
    prefix: s.string(),
  },
  { additionalProperties: s.json() },
);
