import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computationModelAnomalyDetectionConfigurationSchema,
  type ComputationModelAnomalyDetectionConfiguration,
} from "./computation-model-anomaly-detection-configuration.js";

export type ComputationModelConfiguration = {
  anomalyDetection?: ComputationModelAnomalyDetectionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelConfigurationSchema: Schema<ComputationModelConfiguration> =
  s.object<ComputationModelConfiguration>(
    {
      anomalyDetection: s.optional(s.lazy(() => computationModelAnomalyDetectionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
