import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelPropertyPathSegmentSchema,
  type AssetModelPropertyPathSegment,
} from "./asset-model-property-path-segment.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import { propertyTypeSchema, type PropertyType } from "./property-type.js";

export type AssetModelProperty = {
  /**
   * The ID of the asset model property. If you are callling UpdateAssetModel to create a new
   * property: You can specify its ID here, if desired. IoT SiteWise automatically generates a
   * unique ID for you, so this parameter is never required. However, if you prefer to supply your
   * own ID instead, you can specify it here in UUID format. If you specify your own ID, it must be
   * globally unique. If you are calling UpdateAssetModel to modify an existing property: This can
   * be either the actual ID in UUID format, or else externalId: followed by the external ID, if it
   * has one. For more information, see Referenc
   */
  id?: string;
  /**
   * The external ID (if any) provided in the CreateAssetModel or UpdateAssetModel operation. You
   * can assign an external ID by specifying this value as part of a call to UpdateAssetModel.
   * However, you can't change the external ID if one is already assigned. For more information, see
   * Using external IDs in the IoT SiteWise User Guide.
   */
  externalId?: string;
  /** The name of the asset model property. */
  name: string;
  /**
   * The data type of the asset model property. The VIDEO, ANNOTATION, and JSON data types aren't
   * supported for asset model properties. These types are used only by time series that store data
   * for datasets in a workspace. If you specify STRUCT, you must also specify dataTypeSpec to
   * identify the type of the structure for this property.
   */
  dataType: DataType;
  /**
   * The data type of the structure for this property. This parameter exists on properties that have
   * the STRUCT data type.
   */
  dataTypeSpec?: string;
  /** The unit of the asset model property, such as Newtons or RPM. */
  unit?: string;
  type: PropertyType;
  /** The structured path to the property from the root of the asset model. */
  path?: AssetModelPropertyPathSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelPropertySchema: Schema<AssetModelProperty> = s.object<AssetModelProperty>(
  {
    id: s.optional(s.string()),
    externalId: s.optional(s.string()),
    name: s.string(),
    dataType: dataTypeSchema,
    dataTypeSpec: s.optional(s.string()),
    unit: s.optional(s.string()),
    type: propertyTypeSchema,
    path: s.optional(s.array(s.lazy(() => assetModelPropertyPathSegmentSchema))),
  },
  { additionalProperties: s.json() },
);
