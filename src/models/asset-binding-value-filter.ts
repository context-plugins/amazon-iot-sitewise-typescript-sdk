import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetBindingValueFilter = {
  /**
   * The ID of the asset to filter data bindings by. Only data bindings referencing this specific
   * asset are matched.
   */
  assetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetBindingValueFilterSchema: Schema<AssetBindingValueFilter> =
  s.object<AssetBindingValueFilter>(
    {
      assetId: s.string(),
    },
    { additionalProperties: s.json() },
  );
