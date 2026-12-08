import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelCompositeModelPathSegmentSchema,
  type AssetModelCompositeModelPathSegment,
} from "./asset-model-composite-model-path-segment.js";
import {
  assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
  type AssetModelStatusAwsIoTSiteWiseAssetModelsApi,
} from "./asset-model-status-aws-io-tsite-wise-asset-models-api.js";

export type UpdateAssetModelCompositeModelResponse = {
  /** The path to the composite model listing the parent composite models. */
  assetModelCompositeModelPath: AssetModelCompositeModelPathSegment[];
  assetModelStatus: AssetModelStatusAwsIoTSiteWiseAssetModelsApi;
  /** The ID of the asset model. */
  assetModelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssetModelCompositeModelResponseSchema: Schema<UpdateAssetModelCompositeModelResponse> =
  s.object<UpdateAssetModelCompositeModelResponse>(
    {
      assetModelCompositeModelPath: s.array(s.lazy(() => assetModelCompositeModelPathSegmentSchema)),
      assetModelStatus: assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
      assetModelId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
