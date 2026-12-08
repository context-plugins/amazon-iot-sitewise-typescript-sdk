import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAwsIoTSiteWisePortalsApiSchema,
  type CodeAwsIoTSiteWisePortalsApi,
} from "./code-aws-io-tsite-wise-portals-api.js";

export type MonitorErrorDetails = {
  /** The error code. */
  code?: CodeAwsIoTSiteWisePortalsApi;
  /** The error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorErrorDetailsSchema: Schema<MonitorErrorDetails> = s.object<MonitorErrorDetails>(
  {
    code: s.optional(s.lazy(() => codeAwsIoTSiteWisePortalsApiSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
