import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AssetModelTypeListAssetModels = {
  AssetModel: "ASSET_MODEL",
  ComponentModel: "COMPONENT_MODEL",
  Interface: "INTERFACE",
} as const;
export type AssetModelTypeListAssetModels =
  | (typeof AssetModelTypeListAssetModels)[keyof typeof AssetModelTypeListAssetModels]
  | (string & {});

export const assetModelTypeListAssetModelsSchema: EnumSchema<AssetModelTypeListAssetModels> =
  s.enumOf<AssetModelTypeListAssetModels>(AssetModelTypeListAssetModels);
