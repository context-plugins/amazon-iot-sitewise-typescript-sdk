import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingOptionsModelSchema, type LoggingOptionsModel } from "./logging-options-model.js";

export type LoggingRequest = {
  loggingOptions: LoggingOptionsModel;
  /** The name of the workspace. */
  workspaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingRequestSchema: Schema<LoggingRequest> = s.object<LoggingRequest>(
  {
    loggingOptions: loggingOptionsModelSchema,
    workspaceName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
