import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The forwarding state for the given property. */
export const StateAwsIoTSiteWiseAssetModelsApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StateAwsIoTSiteWiseAssetModelsApi =
  | (typeof StateAwsIoTSiteWiseAssetModelsApi)[keyof typeof StateAwsIoTSiteWiseAssetModelsApi]
  | (string & {});

export const stateAwsIoTSiteWiseAssetModelsApiSchema: EnumSchema<StateAwsIoTSiteWiseAssetModelsApi> =
  s.enumOf<StateAwsIoTSiteWiseAssetModelsApi>(StateAwsIoTSiteWiseAssetModelsApi);
