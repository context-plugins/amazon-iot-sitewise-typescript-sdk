import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExportDataType = {
  Video: "VIDEO",
  Telemetry: "TELEMETRY",
  Annotation: "ANNOTATION",
} as const;
export type ExportDataType = (typeof ExportDataType)[keyof typeof ExportDataType] | (string & {});

export const exportDataTypeSchema: EnumSchema<ExportDataType> = s.enumOf<ExportDataType>(ExportDataType);
