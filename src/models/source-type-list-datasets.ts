import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SourceTypeListDatasets = {
  Kendra: "KENDRA",
  Sitewise: "SITEWISE",
} as const;
export type SourceTypeListDatasets =
  | (typeof SourceTypeListDatasets)[keyof typeof SourceTypeListDatasets]
  | (string & {});

export const sourceTypeListDatasetsSchema: EnumSchema<SourceTypeListDatasets> =
  s.enumOf<SourceTypeListDatasets>(SourceTypeListDatasets);
