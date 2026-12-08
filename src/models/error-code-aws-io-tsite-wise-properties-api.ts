import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const ErrorCodeAwsIoTSiteWisePropertiesApi = {
  ResourceNotFoundException: "ResourceNotFoundException",
  InvalidRequestException: "InvalidRequestException",
  AccessDeniedException: "AccessDeniedException",
} as const;
export type ErrorCodeAwsIoTSiteWisePropertiesApi =
  | (typeof ErrorCodeAwsIoTSiteWisePropertiesApi)[keyof typeof ErrorCodeAwsIoTSiteWisePropertiesApi]
  | (string & {});

export const errorCodeAwsIoTSiteWisePropertiesApiSchema: EnumSchema<ErrorCodeAwsIoTSiteWisePropertiesApi> =
  s.enumOf<ErrorCodeAwsIoTSiteWisePropertiesApi>(ErrorCodeAwsIoTSiteWisePropertiesApi);
