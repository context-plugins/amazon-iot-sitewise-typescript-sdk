import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertyValueSchema, type AssetPropertyValue } from "./asset-property-value.js";

export type PutAssetPropertyValueEntry = {
  /** The user specified ID for the entry. You can use this ID to identify which entries failed. */
  entryId: string;
  /** The ID of the asset to update. */
  assetId?: string;
  /** The ID of the asset property for this entry. */
  propertyId?: string;
  /**
   * The alias that identifies the property, such as an OPC-UA server data stream path (for example,
   * /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data
   * streams to asset properties in the IoT SiteWise User Guide.
   */
  propertyAlias?: string;
  /**
   * The list of property values to upload. You can specify up to 10 propertyValues array elements.
   */
  propertyValues: AssetPropertyValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAssetPropertyValueEntrySchema: Schema<PutAssetPropertyValueEntry> =
  s.object<PutAssetPropertyValueEntry>(
    {
      entryId: s.string(),
      assetId: s.optional(s.string()),
      propertyId: s.optional(s.string()),
      propertyAlias: s.optional(s.string()),
      propertyValues: s.array(s.lazy(() => assetPropertyValueSchema)),
    },
    { additionalProperties: s.json() },
  );
