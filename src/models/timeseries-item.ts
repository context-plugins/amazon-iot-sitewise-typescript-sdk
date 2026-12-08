import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSettingsSchema, type FormatSettings } from "./format-settings.js";
import { trimSettingsSchema, type TrimSettings } from "./trim-settings.js";

export type TimeseriesItem = {
  /** The unique identifier for the timeseries. Mutually exclusive with propertyAlias. */
  timeSeriesId?: string;
  /** The customer-friendly alias for the timeseries. Mutually exclusive with timeSeriesId. */
  propertyAlias?: string;
  trimSettings?: TrimSettings;
  formatSettings?: FormatSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeseriesItemSchema: Schema<TimeseriesItem> = s.object<TimeseriesItem>(
  {
    timeSeriesId: s.optional(s.string()),
    propertyAlias: s.optional(s.string()),
    trimSettings: s.optional(s.lazy(() => trimSettingsSchema)),
    formatSettings: s.optional(s.lazy(() => formatSettingsSchema)),
  },
  { additionalProperties: s.json() },
);
