import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of asset model. ASSET_MODEL – (default) An asset model that you can use to create
 * assets. Can't be included as a component in another asset model. COMPONENT_MODEL – A reusable
 * component that you can include in the composite models of other asset models. You can't create
 * assets directly from this type of asset model.
 */
export const AssetModelType = {
  AssetModel: "ASSET_MODEL",
  ComponentModel: "COMPONENT_MODEL",
  Interface: "INTERFACE",
} as const;
export type AssetModelType = (typeof AssetModelType)[keyof typeof AssetModelType] | (string & {});

export const assetModelTypeSchema: EnumSchema<AssetModelType> = s.enumOf<AssetModelType>(AssetModelType);
