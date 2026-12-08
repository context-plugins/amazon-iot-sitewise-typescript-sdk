import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enrichmentTrimSettingsSchema, type EnrichmentTrimSettings } from "./enrichment-trim-settings.js";

export type EventDetection = {
  /**
   * The IoT SiteWise dataset ID containing the video time-series data to analyze. Query IoT
   * SiteWise to discover available datasets in your workspace.
   */
  datasetId: string;
  /**
   * Unique system identifier for the video time series to analyze. Specify either timeSeriesId or
   * propertyAlias, but not both. Use this when you have the system-generated time series identifier
   * from IoT SiteWise.
   */
  timeSeriesId?: string;
  /**
   * Human-readable alias for the video time series to analyze (e.g., /camera/warehouse/zone-a).
   * Specify either propertyAlias or timeSeriesId, but not both. Use this when you have configured
   * friendly aliases in IoT SiteWise for better readability.
   */
  propertyAlias?: string;
  trimSettings: EnrichmentTrimSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventDetectionSchema: Schema<EventDetection> = s.object<EventDetection>(
  {
    datasetId: s.string(),
    timeSeriesId: s.optional(s.string()),
    propertyAlias: s.optional(s.string()),
    trimSettings: enrichmentTrimSettingsSchema,
  },
  { additionalProperties: s.json() },
);
