import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  measurementProcessingConfigSchema,
  type MeasurementProcessingConfig,
} from "./measurement-processing-config.js";

export type Measurement = {
  processingConfig?: MeasurementProcessingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const measurementSchema: Schema<Measurement> = s.object<Measurement>(
  {
    processingConfig: s.optional(s.lazy(() => measurementProcessingConfigSchema)),
  },
  { additionalProperties: s.json() },
);
