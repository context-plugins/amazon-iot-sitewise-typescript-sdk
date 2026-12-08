import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compute location for the given metric property. */
export const ComputeLocationMetricProcessingConfig = {
  Edge: "EDGE",
  Cloud: "CLOUD",
} as const;
export type ComputeLocationMetricProcessingConfig =
  | (typeof ComputeLocationMetricProcessingConfig)[keyof typeof ComputeLocationMetricProcessingConfig]
  | (string & {});

export const computeLocationMetricProcessingConfigSchema: EnumSchema<ComputeLocationMetricProcessingConfig> =
  s.enumOf<ComputeLocationMetricProcessingConfig>(ComputeLocationMetricProcessingConfig);
