import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetModelPropertySchema, type AssetModelProperty } from "./asset-model-property.js";

export type AssetModelCompositeModel = {
  /** The name of the composite model. */
  name: string;
  /** The description of the composite model. */
  description?: string;
  /** The type of the composite model. For alarm composite models, this type is AWS/ALARM. */
  type: string;
  /** The asset property definitions for this composite model. */
  properties?: AssetModelProperty[];
  /** The ID of the asset model composite model. */
  id?: string;
  /**
   * The external ID of the asset model composite model. For more information, see Using external
   * IDs in the IoT SiteWise User Guide.
   */
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelCompositeModelSchema: Schema<AssetModelCompositeModel> =
  s.object<AssetModelCompositeModel>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      type: s.string(),
      properties: s.optional(s.array(s.lazy(() => assetModelPropertySchema))),
      id: s.optional(s.string()),
      externalId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
