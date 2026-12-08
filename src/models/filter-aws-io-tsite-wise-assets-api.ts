import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FilterAwsIoTSiteWiseAssetsApi = {
  All: "ALL",
  TopLevel: "TOP_LEVEL",
} as const;
export type FilterAwsIoTSiteWiseAssetsApi =
  | (typeof FilterAwsIoTSiteWiseAssetsApi)[keyof typeof FilterAwsIoTSiteWiseAssetsApi]
  | (string & {});

export const filterAwsIoTSiteWiseAssetsApiSchema: EnumSchema<FilterAwsIoTSiteWiseAssetsApi> =
  s.enumOf<FilterAwsIoTSiteWiseAssetsApi>(FilterAwsIoTSiteWiseAssetsApi);
