import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetModelHierarchyDefinition = {
  /**
   * The ID to assign to the asset model hierarchy, if desired. IoT SiteWise automatically generates
   * a unique ID for you, so this parameter is never required. However, if you prefer to supply your
   * own ID instead, you can specify it here in UUID format. If you specify your own ID, it must be
   * globally unique.
   */
  id?: string;
  /**
   * An external ID to assign to the asset model hierarchy. The external ID must be unique among
   * asset model hierarchies within this asset model. For more information, see Using external IDs
   * in the IoT SiteWise User Guide.
   */
  externalId?: string;
  /**
   * The name of the asset model hierarchy definition (as specified in the CreateAssetModel or
   * UpdateAssetModel API operation).
   */
  name: string;
  /**
   * The ID of an asset model for this hierarchy. This can be either the actual ID in UUID format,
   * or else externalId: followed by the external ID, if it has one. For more information, see
   * Referencing objects with external IDs in the IoT SiteWise User Guide.
   */
  childAssetModelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelHierarchyDefinitionSchema: Schema<AssetModelHierarchyDefinition> =
  s.object<AssetModelHierarchyDefinition>(
    {
      id: s.optional(s.string()),
      externalId: s.optional(s.string()),
      name: s.string(),
      childAssetModelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
