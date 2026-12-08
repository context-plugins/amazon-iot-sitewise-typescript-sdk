import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FilterListAssetProperties = {
  All: "ALL",
  Base: "BASE",
} as const;
export type FilterListAssetProperties =
  | (typeof FilterListAssetProperties)[keyof typeof FilterListAssetProperties]
  | (string & {});

export const filterListAssetPropertiesSchema: EnumSchema<FilterListAssetProperties> =
  s.enumOf<FilterListAssetProperties>(FilterListAssetProperties);
