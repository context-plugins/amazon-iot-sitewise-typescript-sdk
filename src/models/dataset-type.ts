import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of dataset: a session dataset, a curated dataset, or a connection to an external
 * datasource.
 */
export const DatasetType = {
  Session: "SESSION",
  Curated: "CURATED",
  External: "EXTERNAL",
} as const;
export type DatasetType = (typeof DatasetType)[keyof typeof DatasetType] | (string & {});

export const datasetTypeSchema: EnumSchema<DatasetType> = s.enumOf<DatasetType>(DatasetType);
