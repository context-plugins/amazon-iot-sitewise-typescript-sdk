import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ColumnName = {
  Alias: "ALIAS",
  AssetId: "ASSET_ID",
  PropertyId: "PROPERTY_ID",
  DataType: "DATA_TYPE",
  TimestampSeconds: "TIMESTAMP_SECONDS",
  TimestampNanoOffset: "TIMESTAMP_NANO_OFFSET",
  Quality: "QUALITY",
  Value: "VALUE",
} as const;
export type ColumnName = (typeof ColumnName)[keyof typeof ColumnName] | (string & {});

export const columnNameSchema: EnumSchema<ColumnName> = s.enumOf<ColumnName>(ColumnName);
