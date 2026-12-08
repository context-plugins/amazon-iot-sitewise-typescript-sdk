import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetModelStatusSchema, type AssetModelStatus } from "./asset-model-status.js";

export type DeleteAssetModelInterfaceRelationshipResponse = {
  /** The ID of the asset model. */
  assetModelId: string;
  /** The ID of the interface asset model. */
  interfaceAssetModelId: string;
  /**
   * The ARN of the asset model, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}
   */
  assetModelArn: string;
  assetModelStatus: AssetModelStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAssetModelInterfaceRelationshipResponseSchema: Schema<DeleteAssetModelInterfaceRelationshipResponse> =
  s.object<DeleteAssetModelInterfaceRelationshipResponse>(
    {
      assetModelId: s.string(),
      interfaceAssetModelId: s.string(),
      assetModelArn: s.string(),
      assetModelStatus: assetModelStatusSchema,
    },
    { additionalProperties: s.json() },
  );
