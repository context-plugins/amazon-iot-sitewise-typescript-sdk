import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetModelBindingValueFilter = {
  /**
   * The ID of the asset model to filter data bindings by. Only data bindings referemncing this
   * specific asset model are matched.
   */
  assetModelId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelBindingValueFilterSchema: Schema<AssetModelBindingValueFilter> =
  s.object<AssetModelBindingValueFilter>(
    {
      assetModelId: s.string(),
    },
    { additionalProperties: s.json() },
  );
