import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetModelCompositeModelPathSegment = {
  /** The ID of the path segment. */
  id?: string;
  /** The name of the path segment. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelCompositeModelPathSegmentSchema: Schema<AssetModelCompositeModelPathSegment> =
  s.object<AssetModelCompositeModelPathSegment>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
