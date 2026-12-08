import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the dataset source associated with the dataset. */
export const SourceFormat = {
  KnowledgeBase: "KNOWLEDGE_BASE",
  Timeseries: "TIMESERIES",
} as const;
export type SourceFormat = (typeof SourceFormat)[keyof typeof SourceFormat] | (string & {});

export const sourceFormatSchema: EnumSchema<SourceFormat> = s.enumOf<SourceFormat>(SourceFormat);
