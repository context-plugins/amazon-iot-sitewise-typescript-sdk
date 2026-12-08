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

export type CreateAssetModelCompositeModelResponse = {
  /**
   * The ID of the composed asset model. You can use this ID when you call other IoT SiteWise APIs.
   */
  assetModelCompositeModelId: string;
  /** The path to the composite model listing the parent composite models. */
  assetModelCompositeModelPath: AssetModelCompositeModelPathSegment[];
  assetModelStatus: AssetModelStatusAwsIoTSiteWiseAssetModelsApi;
  /** The ID of the asset model. */
  assetModelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssetModelCompositeModelResponseSchema: Schema<CreateAssetModelCompositeModelResponse> =
  s.object<CreateAssetModelCompositeModelResponse>(
    {
      assetModelCompositeModelId: s.string(),
      assetModelCompositeModelPath: s.array(s.lazy(() => assetModelCompositeModelPathSegmentSchema)),
      assetModelStatus: assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
      assetModelId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
