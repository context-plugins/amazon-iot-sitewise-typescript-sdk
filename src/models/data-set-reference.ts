import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type DataSetReference = {
  /**
   * The ARN of the dataset. The format is
   * arn:${Partition}:iotsitewise:${Region}:${Account}:dataset/${DatasetId}.
   */
  datasetArn?: string;
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSetReferenceSchema: Schema<DataSetReference> = s.object<DataSetReference>(
  {
    datasetArn: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
  },
  { additionalProperties: s.json() },
);
