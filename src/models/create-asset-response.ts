import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetStatusSchema, type AssetStatus } from "./asset-status.js";

export type CreateAssetResponse = {
  /**
   * The ID of the asset, in UUID format. This ID uniquely identifies the asset within IoT SiteWise
   * and can be used with other IoT SiteWise API operations.
   */
  assetId: string;
  /**
   * The ARN of the asset, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}
   */
  assetArn: string;
  assetStatus: AssetStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssetResponseSchema: Schema<CreateAssetResponse> = s.object<CreateAssetResponse>(
  {
    assetId: s.string(),
    assetArn: s.string(),
    assetStatus: assetStatusSchema,
  },
  { additionalProperties: s.json() },
);
