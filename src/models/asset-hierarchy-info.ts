import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetHierarchyInfo = {
  /** The ID of the parent asset in this asset relationship. */
  parentAssetId?: string;
  /** The ID of the child asset in this asset relationship. */
  childAssetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetHierarchyInfoSchema: Schema<AssetHierarchyInfo> = s.object<AssetHierarchyInfo>(
  {
    parentAssetId: s.optional(s.string()),
    childAssetId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
