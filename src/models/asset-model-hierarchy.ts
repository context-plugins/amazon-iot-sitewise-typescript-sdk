import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetModelHierarchy = {
  /**
   * The ID of the asset model hierarchy. This ID is a hierarchyId. If you are callling
   * UpdateAssetModel to create a new hierarchy: You can specify its ID here, if desired. IoT
   * SiteWise automatically generates a unique ID for you, so this parameter is never required.
   * However, if you prefer to supply your own ID instead, you can specify it here in UUID format.
   * If you specify your own ID, it must be globally unique. If you are calling UpdateAssetModel to
   * modify an existing hierarchy: This can be either the actual ID in UUID format, or else
   * externalId: followed by the external ID, if it has one. For m
   */
  id?: string;
  /**
   * The external ID (if any) provided in the CreateAssetModel or UpdateAssetModel operation. You
   * can assign an external ID by specifying this value as part of a call to UpdateAssetModel.
   * However, you can't change the external ID if one is already assigned. For more information, see
   * Using external IDs in the IoT SiteWise User Guide.
   */
  externalId?: string;
  /**
   * The name of the asset model hierarchy that you specify by using the CreateAssetModel or
   * UpdateAssetModel API operation.
   */
  name: string;
  /**
   * The ID of the asset model, in UUID format. All assets in this hierarchy must be instances of
   * the childAssetModelId asset model. IoT SiteWise will always return the actual asset model ID
   * for this value. However, when you are specifying this value as part of a call to
   * UpdateAssetModel, you may provide either the asset model ID or else externalId: followed by the
   * asset model's external ID. For more information, see Using external IDs in the IoT SiteWise
   * User Guide.
   */
  childAssetModelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelHierarchySchema: Schema<AssetModelHierarchy> = s.object<AssetModelHierarchy>(
  {
    id: s.optional(s.string()),
    externalId: s.optional(s.string()),
    name: s.string(),
    childAssetModelId: s.string(),
  },
  { additionalProperties: s.json() },
);
