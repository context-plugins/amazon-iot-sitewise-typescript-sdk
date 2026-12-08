import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compute location for the given transform property. */
export const ComputeLocation = {
  Edge: "EDGE",
  Cloud: "CLOUD",
} as const;
export type ComputeLocation = (typeof ComputeLocation)[keyof typeof ComputeLocation] | (string & {});

export const computeLocationSchema: EnumSchema<ComputeLocation> = s.enumOf<ComputeLocation>(ComputeLocation);
