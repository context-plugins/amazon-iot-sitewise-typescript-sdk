import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ComputationModelType = {
  AnomalyDetection: "ANOMALY_DETECTION",
} as const;
export type ComputationModelType =
  | (typeof ComputationModelType)[keyof typeof ComputationModelType]
  | (string & {});

export const computationModelTypeSchema: EnumSchema<ComputationModelType> =
  s.enumOf<ComputationModelType>(ComputationModelType);
