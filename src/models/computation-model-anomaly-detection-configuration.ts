import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComputationModelAnomalyDetectionConfiguration = {
  /**
   * Define the variable name associated with input properties, with the following format
   * ${VariableName}.
   */
  inputProperties: string;
  /**
   * Define the variable name associated with the result property, and the following format
   * ${VariableName}.
   */
  resultProperty: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelAnomalyDetectionConfigurationSchema: Schema<ComputationModelAnomalyDetectionConfiguration> =
  s.object<ComputationModelAnomalyDetectionConfiguration>(
    {
      inputProperties: s.string(),
      resultProperty: s.string(),
    },
    { additionalProperties: s.json() },
  );
