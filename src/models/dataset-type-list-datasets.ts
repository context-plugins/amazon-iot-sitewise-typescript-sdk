import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DatasetTypeListDatasets = {
  Session: "SESSION",
  Curated: "CURATED",
  External: "EXTERNAL",
} as const;
export type DatasetTypeListDatasets =
  | (typeof DatasetTypeListDatasets)[keyof typeof DatasetTypeListDatasets]
  | (string & {});

export const datasetTypeListDatasetsSchema: EnumSchema<DatasetTypeListDatasets> =
  s.enumOf<DatasetTypeListDatasets>(DatasetTypeListDatasets);
