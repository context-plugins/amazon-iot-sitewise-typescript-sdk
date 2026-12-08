import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
  type AssetModelStatusAwsIoTSiteWiseAssetModelsApi,
} from "./asset-model-status-aws-io-tsite-wise-asset-models-api.js";
import { assetModelTypeSchema, type AssetModelType } from "./asset-model-type.js";

export type AssetModelSummary = {
  /** The ID of the asset model (used with IoT SiteWise API operations). */
  id: string;
  /**
   * The external ID of the asset model. For more information, see Using external IDs in the IoT
   * SiteWise User Guide.
   */
  externalId?: string;
  /**
   * The ARN of the asset model, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}
   */
  arn: string;
  /** The name of the asset model. */
  name: string;
  /**
   * The type of asset model. ASSET_MODEL – (default) An asset model that you can use to create
   * assets. Can't be included as a component in another asset model. COMPONENT_MODEL – A reusable
   * component that you can include in the composite models of other asset models. You can't create
   * assets directly from this type of asset model.
   */
  assetModelType?: AssetModelType;
  /** The asset model description. */
  description: string;
  /** The date the asset model was created, in Unix epoch time. */
  creationDate: Date;
  /** The date the asset model was last updated, in Unix epoch time. */
  lastUpdateDate: Date;
  status: AssetModelStatusAwsIoTSiteWiseAssetModelsApi;
  /** The version number of the asset model. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelSummarySchema: Schema<AssetModelSummary> = s.object<AssetModelSummary>(
  {
    id: s.string(),
    externalId: s.optional(s.string()),
    arn: s.string(),
    name: s.string(),
    assetModelType: s.optional(s.lazy(() => assetModelTypeSchema)),
    description: s.string(),
    creationDate: s.dateTime(),
    lastUpdateDate: s.dateTime(),
    status: assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
