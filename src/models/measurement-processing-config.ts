import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { forwardingConfigSchema, type ForwardingConfig } from "./forwarding-config.js";

export type MeasurementProcessingConfig = {
  forwardingConfig: ForwardingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const measurementProcessingConfigSchema: Schema<MeasurementProcessingConfig> =
  s.object<MeasurementProcessingConfig>(
    {
      forwardingConfig: forwardingConfigSchema,
    },
    { additionalProperties: s.json() },
  );
