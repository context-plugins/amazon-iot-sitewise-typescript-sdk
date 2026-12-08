import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The processing unit allocation that determines the vCPU, memory, and GPU resources. */
export const ProcessingUnit = {
  Units2: "UNITS_2",
  Units4: "UNITS_4",
  Units8: "UNITS_8",
  Units12: "UNITS_12",
  Units16: "UNITS_16",
  Units24: "UNITS_24",
  Units32: "UNITS_32",
  Units36: "UNITS_36",
  Units48: "UNITS_48",
  Units60: "UNITS_60",
  Units64: "UNITS_64",
  Units72: "UNITS_72",
  Units84: "UNITS_84",
  Units96: "UNITS_96",
} as const;
export type ProcessingUnit = (typeof ProcessingUnit)[keyof typeof ProcessingUnit] | (string & {});

export const processingUnitSchema: EnumSchema<ProcessingUnit> = s.enumOf<ProcessingUnit>(ProcessingUnit);
