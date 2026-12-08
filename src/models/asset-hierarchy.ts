import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetHierarchy = {
  /** The ID of the hierarchy. This ID is a hierarchyId. */
  id?: string;
  /**
   * The external ID of the hierarchy, if it has one. When you update an asset hierarchy, you may
   * assign an external ID if it doesn't already have one. You can't change the external ID of an
   * asset hierarchy that already has one. For more information, see Using external IDs in the IoT
   * SiteWise User Guide.
   */
  externalId?: string;
  /** The hierarchy name provided in the CreateAssetModel or UpdateAssetModel API operation. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetHierarchySchema: Schema<AssetHierarchy> = s.object<AssetHierarchy>(
  {
    id: s.optional(s.string()),
    externalId: s.optional(s.string()),
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
