import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceDetailSchema, type SourceDetail } from "./source-detail.js";
import { sourceFormatSchema, type SourceFormat } from "./source-format.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type DatasetSource = {
  /** The type of data source for the dataset. */
  sourceType: SourceType;
  /** The format of the dataset source associated with the dataset. */
  sourceFormat: SourceFormat;
  sourceDetail?: SourceDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetSourceSchema: Schema<DatasetSource> = s.object<DatasetSource>(
  {
    sourceType: sourceTypeSchema,
    sourceFormat: sourceFormatSchema,
    sourceDetail: s.optional(s.lazy(() => sourceDetailSchema)),
  },
  { additionalProperties: s.json() },
);
