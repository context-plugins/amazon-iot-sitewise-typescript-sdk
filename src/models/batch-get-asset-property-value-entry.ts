import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetAssetPropertyValueEntry = {
  /** The ID of the entry. */
  entryId: string;
  /** The ID of the asset in which the asset property was created. */
  assetId?: string;
  /** The ID of the asset property, in UUID format. */
  propertyId?: string;
  /**
   * The alias that identifies the property, such as an OPC-UA server data stream path (for example,
   * /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data
   * streams to asset properties in the IoT SiteWise User Guide.
   */
  propertyAlias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyValueEntrySchema: Schema<BatchGetAssetPropertyValueEntry> =
  s.object<BatchGetAssetPropertyValueEntry>(
    {
      entryId: s.string(),
      assetId: s.optional(s.string()),
      propertyId: s.optional(s.string()),
      propertyAlias: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
