import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetCompositeModelSummarySchema,
  type AssetCompositeModelSummary,
} from "./asset-composite-model-summary.js";
import { assetCompositeModelSchema, type AssetCompositeModel } from "./asset-composite-model.js";
import { assetHierarchySchema, type AssetHierarchy } from "./asset-hierarchy.js";
import { assetPropertySchema, type AssetProperty } from "./asset-property.js";
import { assetStatusSchema, type AssetStatus } from "./asset-status.js";

export type DescribeAssetResponse = {
  /** The ID of the asset, in UUID format. */
  assetId: string;
  /** The external ID of the asset, if any. */
  assetExternalId?: string;
  /**
   * The ARN of the asset, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}
   */
  assetArn: string;
  /** The name of the asset. */
  assetName: string;
  /** The ID of the asset model that was used to create the asset. */
  assetModelId: string;
  /**
   * The list of asset properties for the asset. This object doesn't include properties that you
   * define in composite models. You can find composite model properties in the assetCompositeModels
   * object.
   */
  assetProperties: AssetProperty[];
  /**
   * A list of asset hierarchies that each contain a hierarchyId. A hierarchy specifies allowed
   * parent/child asset relationships.
   */
  assetHierarchies: AssetHierarchy[];
  /** The composite models for the asset. */
  assetCompositeModels?: AssetCompositeModel[];
  /** The date the asset was created, in Unix epoch time. */
  assetCreationDate: Date;
  /** The date the asset was last updated, in Unix epoch time. */
  assetLastUpdateDate: Date;
  assetStatus: AssetStatus;
  /** A description for the asset. */
  assetDescription?: string;
  /** The list of the immediate child custom composite model summaries for the asset. */
  assetCompositeModelSummaries?: AssetCompositeModelSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssetResponseSchema: Schema<DescribeAssetResponse> = s.object<DescribeAssetResponse>(
  {
    assetId: s.string(),
    assetExternalId: s.optional(s.string()),
    assetArn: s.string(),
    assetName: s.string(),
    assetModelId: s.string(),
    assetProperties: s.array(s.lazy(() => assetPropertySchema)),
    assetHierarchies: s.array(s.lazy(() => assetHierarchySchema)),
    assetCompositeModels: s.optional(s.array(s.lazy(() => assetCompositeModelSchema))),
    assetCreationDate: s.dateTime(),
    assetLastUpdateDate: s.dateTime(),
    assetStatus: assetStatusSchema,
    assetDescription: s.optional(s.string()),
    assetCompositeModelSummaries: s.optional(s.array(s.lazy(() => assetCompositeModelSummarySchema))),
  },
  { additionalProperties: s.json() },
);
