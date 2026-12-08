import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregateTypeSchema, type AggregateType } from "./aggregate-type.js";
import { qualityVariantCccbdlSchema, type QualityVariantCccbdl } from "./quality-variant-cccbdl.js";
import { timeOrderingSchema, type TimeOrdering } from "./time-ordering.js";

export type BatchGetAssetPropertyAggregatesEntry = {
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
  /** The data aggregating function. */
  aggregateTypes: AggregateType[];
  /** The time interval over which to aggregate data. */
  resolution: string;
  /**
   * The exclusive start of the range from which to query historical data, expressed in seconds in
   * Unix epoch time.
   */
  startDate: Date;
  /**
   * The inclusive end of the range from which to query historical data, expressed in seconds in
   * Unix epoch time.
   */
  endDate: Date;
  /** The quality by which to filter asset data. */
  qualities?: QualityVariantCccbdl[];
  /** The chronological sorting order of the requested information. Default: ASCENDING */
  timeOrdering?: TimeOrdering;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyAggregatesEntrySchema: Schema<BatchGetAssetPropertyAggregatesEntry> =
  s.object<BatchGetAssetPropertyAggregatesEntry>(
    {
      entryId: s.string(),
      assetId: s.optional(s.string()),
      propertyId: s.optional(s.string()),
      propertyAlias: s.optional(s.string()),
      aggregateTypes: s.array(s.lazy(() => aggregateTypeSchema)),
      resolution: s.string(),
      startDate: s.dateTime(),
      endDate: s.dateTime(),
      qualities: s.optional(s.array(s.lazy(() => qualityVariantCccbdlSchema))),
      timeOrdering: s.optional(s.lazy(() => timeOrderingSchema)),
    },
    { additionalProperties: s.json() },
  );
