import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current notification state. */
export const StateAwsIoTSiteWiseAssetsApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateAwsIoTSiteWiseAssetsApi =
  | (typeof StateAwsIoTSiteWiseAssetsApi)[keyof typeof StateAwsIoTSiteWiseAssetsApi]
  | (string & {});

export const stateAwsIoTSiteWiseAssetsApiSchema: EnumSchema<StateAwsIoTSiteWiseAssetsApi> =
  s.enumOf<StateAwsIoTSiteWiseAssetsApi>(StateAwsIoTSiteWiseAssetsApi);
