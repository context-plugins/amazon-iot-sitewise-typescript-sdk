import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
  type AssetModelStatusAwsIoTSiteWiseAssetModelsApi,
} from "./asset-model-status-aws-io-tsite-wise-asset-models-api.js";

export type DeleteAssetModelCompositeModelResponse = {
  assetModelStatus: AssetModelStatusAwsIoTSiteWiseAssetModelsApi;
  /** The ID of the asset model. */
  assetModelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAssetModelCompositeModelResponseSchema: Schema<DeleteAssetModelCompositeModelResponse> =
  s.object<DeleteAssetModelCompositeModelResponse>(
    {
      assetModelStatus: assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
      assetModelId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
