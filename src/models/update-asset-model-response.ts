import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
  type AssetModelStatusAwsIoTSiteWiseAssetModelsApi,
} from "./asset-model-status-aws-io-tsite-wise-asset-models-api.js";

export type UpdateAssetModelResponse = {
  /** The ID of the asset model. */
  assetModelId?: string;
  assetModelStatus: AssetModelStatusAwsIoTSiteWiseAssetModelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssetModelResponseSchema: Schema<UpdateAssetModelResponse> =
  s.object<UpdateAssetModelResponse>(
    {
      assetModelId: s.optional(s.string()),
      assetModelStatus: assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
    },
    { additionalProperties: s.json() },
  );
