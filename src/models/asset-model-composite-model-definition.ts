import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelPropertyDefinitionSchema,
  type AssetModelPropertyDefinition,
} from "./asset-model-property-definition.js";

export type AssetModelCompositeModelDefinition = {
  /**
   * The ID to assign to the composite model, if desired. IoT SiteWise automatically generates a
   * unique ID for you, so this parameter is never required. However, if you prefer to supply your
   * own ID instead, you can specify it here in UUID format. If you specify your own ID, it must be
   * globally unique.
   */
  id?: string;
  /**
   * An external ID to assign to the composite model. The external ID must be unique among composite
   * models within this asset model. For more information, see Using external IDs in the IoT
   * SiteWise User Guide.
   */
  externalId?: string;
  /** The name of the composite model. */
  name: string;
  /** The description of the composite model. */
  description?: string;
  /** The type of the composite model. For alarm composite models, this type is AWS/ALARM. */
  type: string;
  /** The asset property definitions for this composite model. */
  properties?: AssetModelPropertyDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelCompositeModelDefinitionSchema: Schema<AssetModelCompositeModelDefinition> =
  s.object<AssetModelCompositeModelDefinition>(
    {
      id: s.optional(s.string()),
      externalId: s.optional(s.string()),
      name: s.string(),
      description: s.optional(s.string()),
      type: s.string(),
      properties: s.optional(s.array(s.lazy(() => assetModelPropertyDefinitionSchema))),
    },
    { additionalProperties: s.json() },
  );
