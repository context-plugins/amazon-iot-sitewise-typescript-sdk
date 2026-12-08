import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSettingsSchema, type FormatSettings } from "./format-settings.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type WorkspacesGetCaptureDataRequest = {
  startTime: TimeInNanos;
  endTime: TimeInNanos;
  /**
   * The time series ID that identifies the capture source. Mutually exclusive with propertyAlias.
   */
  timeSeriesId?: string;
  /**
   * The property alias that identifies the capture source. Mutually exclusive with timeSeriesId.
   */
  propertyAlias?: string;
  formatSettings?: FormatSettings;
  /** The token from a previous response used to continue retrieving data. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesGetCaptureDataRequestSchema: Schema<WorkspacesGetCaptureDataRequest> =
  s.object<WorkspacesGetCaptureDataRequest>(
    {
      startTime: timeInNanosSchema,
      endTime: timeInNanosSchema,
      timeSeriesId: s.optional(s.string()),
      propertyAlias: s.optional(s.string()),
      formatSettings: s.optional(s.lazy(() => formatSettingsSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
