import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeAwsIoTSiteWisePortalsApi = {
  InternalFailure: "INTERNAL_FAILURE",
  ValidationError: "VALIDATION_ERROR",
  LimitExceeded: "LIMIT_EXCEEDED",
} as const;
export type CodeAwsIoTSiteWisePortalsApi =
  | (typeof CodeAwsIoTSiteWisePortalsApi)[keyof typeof CodeAwsIoTSiteWisePortalsApi]
  | (string & {});

export const codeAwsIoTSiteWisePortalsApiSchema: EnumSchema<CodeAwsIoTSiteWisePortalsApi> =
  s.enumOf<CodeAwsIoTSiteWisePortalsApi>(CodeAwsIoTSiteWisePortalsApi);
