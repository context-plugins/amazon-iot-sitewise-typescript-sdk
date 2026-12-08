import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelPropertyDefinitionSchema,
  type AssetModelPropertyDefinition,
} from "./asset-model-property-definition.js";

export type AssetModelsCompositeModelsRequest = {
  /**
   * An external ID to assign to the composite model. If the composite model is a derived composite
   * model, or one nested inside a component model, you can only set the external ID using
   * UpdateAssetModelCompositeModel and specifying the derived ID of the model or property from the
   * created model it's a part of.
   */
  assetModelCompositeModelExternalId?: string;
  /** The ID of the parent composite model in this asset model relationship. */
  parentAssetModelCompositeModelId?: string;
  /**
   * The ID of the composite model. IoT SiteWise automatically generates a unique ID for you, so
   * this parameter is never required. However, if you prefer to supply your own ID instead, you can
   * specify it here in UUID format. If you specify your own ID, it must be globally unique.
   */
  assetModelCompositeModelId?: string;
  /** A description for the composite model. */
  assetModelCompositeModelDescription?: string;
  /** A unique name for the composite model. */
  assetModelCompositeModelName: string;
  /** The composite model type. Valid values are AWS/ALARM, CUSTOM, or AWS/L4E_ANOMALY. */
  assetModelCompositeModelType: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** The ID of a component model which is reused to create this composite model. */
  composedAssetModelId?: string;
  /**
   * The property definitions of the composite model. For more information, see Inline custom
   * composite models in the IoT SiteWise User Guide. You can specify up to 200 properties per
   * composite model. For more information, see Quotas in the IoT SiteWise User Guide.
   */
  assetModelCompositeModelProperties?: AssetModelPropertyDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelsCompositeModelsRequestSchema: Schema<AssetModelsCompositeModelsRequest> =
  s.object<AssetModelsCompositeModelsRequest>(
    {
      assetModelCompositeModelExternalId: s.optional(s.string()),
      parentAssetModelCompositeModelId: s.optional(s.string()),
      assetModelCompositeModelId: s.optional(s.string()),
      assetModelCompositeModelDescription: s.optional(s.string()),
      assetModelCompositeModelName: s.string(),
      assetModelCompositeModelType: s.string(),
      clientToken: s.optional(s.string()),
      composedAssetModelId: s.optional(s.string()),
      assetModelCompositeModelProperties: s.optional(
        s.array(s.lazy(() => assetModelPropertyDefinitionSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
