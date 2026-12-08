import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetItemSchema, type DatasetItem } from "./dataset-item.js";
import { timeseriesItemSchema, type TimeseriesItem } from "./timeseries-item.js";

/** Exactly one member is set. */
export type ProcessingInput = {
  /** List of individual timeseries items to process. */
  timeseries?: TimeseriesItem[];
  dataset?: DatasetItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processingInputSchema: Schema<ProcessingInput> = s.object<ProcessingInput>(
  {
    timeseries: s.optional(s.array(s.lazy(() => timeseriesItemSchema))),
    dataset: s.optional(s.lazy(() => datasetItemSchema)),
  },
  { additionalProperties: s.json() },
);
