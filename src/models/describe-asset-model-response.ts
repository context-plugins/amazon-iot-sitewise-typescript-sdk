import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelCompositeModelSummarySchema,
  type AssetModelCompositeModelSummary,
} from "./asset-model-composite-model-summary.js";
import {
  assetModelCompositeModelSchema,
  type AssetModelCompositeModel,
} from "./asset-model-composite-model.js";
import { assetModelHierarchySchema, type AssetModelHierarchy } from "./asset-model-hierarchy.js";
import { assetModelPropertySchema, type AssetModelProperty } from "./asset-model-property.js";
import {
  assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
  type AssetModelStatusAwsIoTSiteWiseAssetModelsApi,
} from "./asset-model-status-aws-io-tsite-wise-asset-models-api.js";
import { assetModelTypeSchema, type AssetModelType } from "./asset-model-type.js";
import { interfaceRelationshipSchema, type InterfaceRelationship } from "./interface-relationship.js";

export type DescribeAssetModelResponse = {
  /** The ID of the asset model, in UUID format. */
  assetModelId: string;
  /** The external ID of the asset model, if any. */
  assetModelExternalId?: string;
  /**
   * The ARN of the asset model, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}
   */
  assetModelArn: string;
  /** The name of the asset model. */
  assetModelName: string;
  /**
   * The type of asset model. ASSET_MODEL – (default) An asset model that you can use to create
   * assets. Can't be included as a component in another asset model. COMPONENT_MODEL – A reusable
   * component that you can include in the composite models of other asset models. You can't create
   * assets directly from this type of asset model.
   */
  assetModelType?: AssetModelType;
  /** The asset model's description. */
  assetModelDescription: string;
  /**
   * The list of asset properties for the asset model. This object doesn't include properties that
   * you define in composite models. You can find composite model properties in the
   * assetModelCompositeModels object.
   */
  assetModelProperties: AssetModelProperty[];
  /**
   * A list of asset model hierarchies that each contain a childAssetModelId and a hierarchyId
   * (named id). A hierarchy specifies allowed parent/child asset relationships for an asset model.
   */
  assetModelHierarchies: AssetModelHierarchy[];
  /**
   * The list of built-in composite models for the asset model, such as those with those of type
   * AWS/ALARMS.
   */
  assetModelCompositeModels?: AssetModelCompositeModel[];
  /** The list of the immediate child custom composite model summaries for the asset model. */
  assetModelCompositeModelSummaries?: AssetModelCompositeModelSummary[];
  /** The date the asset model was created, in Unix epoch time. */
  assetModelCreationDate: Date;
  /** The date the asset model was last updated, in Unix epoch time. */
  assetModelLastUpdateDate: Date;
  assetModelStatus: AssetModelStatusAwsIoTSiteWiseAssetModelsApi;
  /** The version of the asset model. See Asset model versions in the IoT SiteWise User Guide. */
  assetModelVersion?: string;
  /**
   * A list of interface details that describe the interfaces implemented by this asset model,
   * including interface asset model IDs and property mappings.
   */
  interfaceDetails?: InterfaceRelationship[];
  /**
   * The entity tag (ETag) is a hash of the retrieved version of the asset model. It's used to make
   * concurrent updates safely to the resource. See Optimistic locking for asset model writes in the
   * IoT SiteWise User Guide. See Optimistic locking for asset model writes in the IoT SiteWise User
   * Guide.
   */
  eTag?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssetModelResponseSchema: Schema<DescribeAssetModelResponse> =
  s.object<DescribeAssetModelResponse>(
    {
      assetModelId: s.string(),
      assetModelExternalId: s.optional(s.string()),
      assetModelArn: s.string(),
      assetModelName: s.string(),
      assetModelType: s.optional(s.lazy(() => assetModelTypeSchema)),
      assetModelDescription: s.string(),
      assetModelProperties: s.array(s.lazy(() => assetModelPropertySchema)),
      assetModelHierarchies: s.array(s.lazy(() => assetModelHierarchySchema)),
      assetModelCompositeModels: s.optional(s.array(s.lazy(() => assetModelCompositeModelSchema))),
      assetModelCompositeModelSummaries: s.optional(
        s.array(s.lazy(() => assetModelCompositeModelSummarySchema)),
      ),
      assetModelCreationDate: s.dateTime(),
      assetModelLastUpdateDate: s.dateTime(),
      assetModelStatus: assetModelStatusAwsIoTSiteWiseAssetModelsApiSchema,
      assetModelVersion: s.optional(s.string()),
      interfaceDetails: s.optional(s.array(s.lazy(() => interfaceRelationshipSchema))),
      eTag: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
