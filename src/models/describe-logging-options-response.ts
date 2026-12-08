import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingOptionsModelSchema, type LoggingOptionsModel } from "./logging-options-model.js";

export type DescribeLoggingOptionsResponse = {
  loggingOptions: LoggingOptionsModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoggingOptionsResponseSchema: Schema<DescribeLoggingOptionsResponse> =
  s.object<DescribeLoggingOptionsResponse>(
    {
      loggingOptions: loggingOptionsModelSchema,
    },
    { additionalProperties: s.json() },
  );
