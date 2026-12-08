import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTypeAssetModelPropertyDefinitionSchema,
  type DataTypeAssetModelPropertyDefinition,
} from "./data-type-asset-model-property-definition.js";
import { propertyTypeSchema, type PropertyType } from "./property-type.js";

export type AssetModelPropertyDefinition = {
  /**
   * The ID to assign to the asset model property, if desired. IoT SiteWise automatically generates
   * a unique ID for you, so this parameter is never required. However, if you prefer to supply your
   * own ID instead, you can specify it here in UUID format. If you specify your own ID, it must be
   * globally unique.
   */
  id?: string;
  /**
   * An external ID to assign to the property definition. The external ID must be unique among
   * property definitions within this asset model. For more information, see Using external IDs in
   * the IoT SiteWise User Guide.
   */
  externalId?: string;
  /** The name of the property definition. */
  name: string;
  /**
   * The data type of the property definition. The VIDEO, ANNOTATION, and JSON data types aren't
   * supported for asset model properties. These types are used only by time series that store data
   * for datasets in a workspace. If you specify STRUCT, you must also specify dataTypeSpec to
   * identify the type of the structure for this property.
   */
  dataType: DataTypeAssetModelPropertyDefinition;
  /**
   * The data type of the structure for this property. This parameter is required on properties that
   * have the STRUCT data type. The options for this parameter depend on the type of the composite
   * model in which you define this property. Use AWS/ALARM_STATE for alarm state in alarm composite
   * models.
   */
  dataTypeSpec?: string;
  /** The unit of the property definition, such as Newtons or RPM. */
  unit?: string;
  type: PropertyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelPropertyDefinitionSchema: Schema<AssetModelPropertyDefinition> =
  s.object<AssetModelPropertyDefinition>(
    {
      id: s.optional(s.string()),
      externalId: s.optional(s.string()),
      name: s.string(),
      dataType: dataTypeAssetModelPropertyDefinitionSchema,
      dataTypeSpec: s.optional(s.string()),
      unit: s.optional(s.string()),
      type: propertyTypeSchema,
    },
    { additionalProperties: s.json() },
  );
