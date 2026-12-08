import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelCompositeModelSchema,
  type AssetModelCompositeModel,
} from "./asset-model-composite-model.js";
import { assetModelHierarchySchema, type AssetModelHierarchy } from "./asset-model-hierarchy.js";
import { assetModelPropertySchema, type AssetModelProperty } from "./asset-model-property.js";

export type AssetModelsRequestUpdateAssetModel = {
  /**
   * An external ID to assign to the asset model. The asset model must not already have an external
   * ID. The external ID must be unique within your Amazon Web Services account. For more
   * information, see Using external IDs in the IoT SiteWise User Guide.
   */
  assetModelExternalId?: string;
  /** A unique name for the asset model. */
  assetModelName: string;
  /** A description for the asset model. */
  assetModelDescription?: string;
  /**
   * The updated property definitions of the asset model. For more information, see Asset properties
   * in the IoT SiteWise User Guide. You can specify up to 200 properties per asset model. For more
   * information, see Quotas in the IoT SiteWise User Guide.
   */
  assetModelProperties?: AssetModelProperty[];
  /**
   * The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model
   * whose assets can be children of any other assets created from this asset model. For more
   * information, see Asset hierarchies in the IoT SiteWise User Guide. You can specify up to 10
   * hierarchies per asset model. For more information, see Quotas in the IoT SiteWise User Guide.
   */
  assetModelHierarchies?: AssetModelHierarchy[];
  /**
   * The composite models that are part of this asset model. It groups properties (such as
   * attributes, measurements, transforms, and metrics) and child composite models that model parts
   * of your industrial equipment. Each composite model has a type that defines the properties that
   * the composite model supports. Use composite models to define alarms on this asset model. When
   * creating custom composite models, you need to use CreateAssetModelCompositeModel. For more
   * information, see Creating custom composite models (Components) in the IoT SiteWise User Guide.
   */
  assetModelCompositeModels?: AssetModelCompositeModel[];
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelsRequestUpdateAssetModelSchema: Schema<AssetModelsRequestUpdateAssetModel> =
  s.object<AssetModelsRequestUpdateAssetModel>(
    {
      assetModelExternalId: s.optional(s.string()),
      assetModelName: s.string(),
      assetModelDescription: s.optional(s.string()),
      assetModelProperties: s.optional(s.array(s.lazy(() => assetModelPropertySchema))),
      assetModelHierarchies: s.optional(s.array(s.lazy(() => assetModelHierarchySchema))),
      assetModelCompositeModels: s.optional(s.array(s.lazy(() => assetModelCompositeModelSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
