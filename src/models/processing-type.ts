import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The processing type for compute resources. */
export const ProcessingType = {
  GenericComputeProcessing: "GENERIC_COMPUTE_PROCESSING",
  HardwareAcceleratedProcessing: "HARDWARE_ACCELERATED_PROCESSING",
} as const;
export type ProcessingType = (typeof ProcessingType)[keyof typeof ProcessingType] | (string & {});

export const processingTypeSchema: EnumSchema<ProcessingType> = s.enumOf<ProcessingType>(ProcessingType);
