import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventDetectionSchema, type EventDetection } from "./event-detection.js";

/** Exactly one member is set. */
export type EnrichmentJobConfiguration = {
  eventDetection?: EventDetection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrichmentJobConfigurationSchema: Schema<EnrichmentJobConfiguration> =
  s.object<EnrichmentJobConfiguration>(
    {
      eventDetection: s.optional(s.lazy(() => eventDetectionSchema)),
    },
    { additionalProperties: s.json() },
  );
