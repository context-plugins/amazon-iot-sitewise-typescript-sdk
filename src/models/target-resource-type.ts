import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TargetResourceType = {
  Asset: "ASSET",
  ComputationModel: "COMPUTATION_MODEL",
} as const;
export type TargetResourceType = (typeof TargetResourceType)[keyof typeof TargetResourceType] | (string & {});

export const targetResourceTypeSchema: EnumSchema<TargetResourceType> =
  s.enumOf<TargetResourceType>(TargetResourceType);
