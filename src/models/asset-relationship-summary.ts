import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetHierarchyInfoSchema, type AssetHierarchyInfo } from "./asset-hierarchy-info.js";

export type AssetRelationshipSummary = {
  hierarchyInfo?: AssetHierarchyInfo;
  /**
   * The relationship type of the assets in this relationship. This value is one of the following:
   * HIERARCHY – The assets are related through an asset hierarchy. If you specify this relationship
   * type, this asset relationship includes the hierarchyInfo object.
   *
   * @default "HIERARCHY"
   */
  relationshipType?: "HIERARCHY";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetRelationshipSummarySchema: Schema<AssetRelationshipSummary> =
  s.object<AssetRelationshipSummary>(
    {
      hierarchyInfo: s.optional(s.lazy(() => assetHierarchyInfoSchema)),
      relationshipType: s.defaulted(s.literal("HIERARCHY"), "HIERARCHY"),
    },
    { additionalProperties: s.json() },
  );
