import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertySchema, type AssetProperty } from "./asset-property.js";

export type AssetCompositeModel = {
  /** The name of the composite model. */
  name: string;
  /** The description of the composite model. */
  description?: string;
  /** The type of the composite model. For alarm composite models, this type is AWS/ALARM. */
  type: string;
  /** The asset properties that this composite model defines. */
  properties: AssetProperty[];
  /** The ID of the asset composite model. */
  id?: string;
  /**
   * The external ID of the asset composite model. For more information, see Using external IDs in
   * the IoT SiteWise User Guide.
   */
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetCompositeModelSchema: Schema<AssetCompositeModel> = s.object<AssetCompositeModel>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    type: s.string(),
    properties: s.array(s.lazy(() => assetPropertySchema)),
    id: s.optional(s.string()),
    externalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
