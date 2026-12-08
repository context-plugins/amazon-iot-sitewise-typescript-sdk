import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
  type AssetModelStatusAwsIoTSiteWiseAssetModelsApi,
} from "./asset-model-status-aws-io-tsite-wise-asset-models-api.js";

export type CreateAssetModelResponse = {
  /**
   * The ID of the asset model, in UUID format. You can use this ID when you call other IoT SiteWise
   * API operations.
   */
  assetModelId: string;
  /**
   * The ARN of the asset model, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}
   */
  assetModelArn: string;
  assetModelStatus: AssetModelStatusAwsIoTSiteWiseAssetModelsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssetModelResponseSchema: Schema<CreateAssetModelResponse> =
  s.object<CreateAssetModelResponse>(
    {
      assetModelId: s.string(),
      assetModelArn: s.string(),
      assetModelStatus: assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
    },
    { additionalProperties: s.json() },
  );
