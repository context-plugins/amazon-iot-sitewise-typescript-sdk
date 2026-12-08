import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computeLocationMetricProcessingConfigSchema,
  type ComputeLocationMetricProcessingConfig,
} from "./compute-location-metric-processing-config.js";

export type MetricProcessingConfig = {
  /** The compute location for the given metric property. */
  computeLocation: ComputeLocationMetricProcessingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricProcessingConfigSchema: Schema<MetricProcessingConfig> = s.object<MetricProcessingConfig>(
  {
    computeLocation: computeLocationMetricProcessingConfigSchema,
  },
  { additionalProperties: s.json() },
);
