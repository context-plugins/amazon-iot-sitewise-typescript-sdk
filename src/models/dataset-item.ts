import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportDataTypeSchema, type ExportDataType } from "./export-data-type.js";
import { trimSettingsSchema, type TrimSettings } from "./trim-settings.js";

export type DatasetItem = {
  /** The unique identifier for the dataset. */
  datasetId: string;
  trimSettings?: TrimSettings;
  /** The optional subset of data types to export. If omitted, all data types are exported. */
  exportDataTypes?: ExportDataType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetItemSchema: Schema<DatasetItem> = s.object<DatasetItem>(
  {
    datasetId: s.string(),
    trimSettings: s.optional(s.lazy(() => trimSettingsSchema)),
    exportDataTypes: s.optional(s.array(s.lazy(() => exportDataTypeSchema))),
  },
  { additionalProperties: s.json() },
);
