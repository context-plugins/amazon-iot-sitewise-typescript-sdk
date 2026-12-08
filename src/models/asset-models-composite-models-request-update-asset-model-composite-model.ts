import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetModelPropertySchema, type AssetModelProperty } from "./asset-model-property.js";

export type AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel = {
  /**
   * An external ID to assign to the asset model. You can only set the external ID of the asset
   * model if it wasn't set when it was created, or you're setting it to the exact same thing as
   * when it was created.
   */
  assetModelCompositeModelExternalId?: string;
  /** A description for the composite model. */
  assetModelCompositeModelDescription?: string;
  /** A unique name for the composite model. */
  assetModelCompositeModelName: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * The property definitions of the composite model. For more information, see Inline custom
   * composite models in the IoT SiteWise User Guide. You can specify up to 200 properties per
   * composite model. For more information, see Quotas in the IoT SiteWise User Guide.
   */
  assetModelCompositeModelProperties?: AssetModelProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelsCompositeModelsRequestUpdateAssetModelCompositeModelSchema: Schema<AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel> =
  s.object<AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel>(
    {
      assetModelCompositeModelExternalId: s.optional(s.string()),
      assetModelCompositeModelDescription: s.optional(s.string()),
      assetModelCompositeModelName: s.string(),
      clientToken: s.optional(s.string()),
      assetModelCompositeModelProperties: s.optional(s.array(s.lazy(() => assetModelPropertySchema))),
    },
    { additionalProperties: s.json() },
  );
