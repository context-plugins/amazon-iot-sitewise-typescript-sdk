import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Classification of the failure. */
export const CodeAwsIoTSiteWiseExecutionsApi = {
  ValidationError: "VALIDATION_ERROR",
  InternalFailure: "INTERNAL_FAILURE",
  ExecutionError: "EXECUTION_ERROR",
  TimedOut: "TIMED_OUT",
} as const;
export type CodeAwsIoTSiteWiseExecutionsApi =
  | (typeof CodeAwsIoTSiteWiseExecutionsApi)[keyof typeof CodeAwsIoTSiteWiseExecutionsApi]
  | (string & {});

export const codeAwsIoTSiteWiseExecutionsApiSchema: EnumSchema<CodeAwsIoTSiteWiseExecutionsApi> =
  s.enumOf<CodeAwsIoTSiteWiseExecutionsApi>(CodeAwsIoTSiteWiseExecutionsApi);
