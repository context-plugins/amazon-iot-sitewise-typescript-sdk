import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { stateAssetModelStatusSchema, type StateAssetModelStatus } from "./state-asset-model-status.js";

export type AssetModelStatusAwsIoTSiteWiseAssetModelsApi = {
  /** The current state of the asset model. */
  state: StateAssetModelStatus;
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema: Schema<AssetModelStatusAwsIoTSiteWiseAssetModelsApi> =
  s.object<AssetModelStatusAwsIoTSiteWiseAssetModelsApi>(
    {
      state: stateAssetModelStatusSchema,
      error: s.optional(s.lazy(() => errorDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
