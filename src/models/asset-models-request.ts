import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelCompositeModelDefinitionSchema,
  type AssetModelCompositeModelDefinition,
} from "./asset-model-composite-model-definition.js";
import {
  assetModelHierarchyDefinitionSchema,
  type AssetModelHierarchyDefinition,
} from "./asset-model-hierarchy-definition.js";
import {
  assetModelPropertyDefinitionSchema,
  type AssetModelPropertyDefinition,
} from "./asset-model-property-definition.js";
import { assetModelTypeSchema, type AssetModelType } from "./asset-model-type.js";

export type AssetModelsRequest = {
  /** A unique name for the asset model. */
  assetModelName: string;
  /**
   * The type of asset model. ASSET_MODEL – (default) An asset model that you can use to create
   * assets. Can't be included as a component in another asset model. COMPONENT_MODEL – A reusable
   * component that you can include in the composite models of other asset models. You can't create
   * assets directly from this type of asset model.
   */
  assetModelType?: AssetModelType;
  /**
   * The ID to assign to the asset model, if desired. IoT SiteWise automatically generates a unique
   * ID for you, so this parameter is never required. However, if you prefer to supply your own ID
   * instead, you can specify it here in UUID format. If you specify your own ID, it must be
   * globally unique.
   */
  assetModelId?: string;
  /**
   * An external ID to assign to the asset model. The external ID must be unique within your Amazon
   * Web Services account. For more information, see Using external IDs in the IoT SiteWise User
   * Guide.
   */
  assetModelExternalId?: string;
  /** A description for the asset model. */
  assetModelDescription?: string;
  /**
   * The property definitions of the asset model. For more information, see Asset properties in the
   * IoT SiteWise User Guide. You can specify up to 200 properties per asset model. For more
   * information, see Quotas in the IoT SiteWise User Guide.
   */
  assetModelProperties?: AssetModelPropertyDefinition[];
  /**
   * The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose
   * assets can be children of any other assets created from this asset model. For more information,
   * see Asset hierarchies in the IoT SiteWise User Guide. You can specify up to 10 hierarchies per
   * asset model. For more information, see Quotas in the IoT SiteWise User Guide.
   */
  assetModelHierarchies?: AssetModelHierarchyDefinition[];
  /**
   * The composite models that are part of this asset model. It groups properties (such as
   * attributes, measurements, transforms, and metrics) and child composite models that model parts
   * of your industrial equipment. Each composite model has a type that defines the properties that
   * the composite model supports. Use composite models to define alarms on this asset model. When
   * creating custom composite models, you need to use CreateAssetModelCompositeModel. For more
   * information, see Creating custom composite models (Components) in the IoT SiteWise User Guide.
   */
  assetModelCompositeModels?: AssetModelCompositeModelDefinition[];
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that contain metadata for the asset model. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelsRequestSchema: Schema<AssetModelsRequest> = s.object<AssetModelsRequest>(
  {
    assetModelName: s.string(),
    assetModelType: s.optional(s.lazy(() => assetModelTypeSchema)),
    assetModelId: s.optional(s.string()),
    assetModelExternalId: s.optional(s.string()),
    assetModelDescription: s.optional(s.string()),
    assetModelProperties: s.optional(s.array(s.lazy(() => assetModelPropertyDefinitionSchema))),
    assetModelHierarchies: s.optional(s.array(s.lazy(() => assetModelHierarchyDefinitionSchema))),
    assetModelCompositeModels: s.optional(s.array(s.lazy(() => assetModelCompositeModelDefinitionSchema))),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
