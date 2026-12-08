import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSetReferenceSchema, type DataSetReference } from "./data-set-reference.js";

export type Reference = {
  dataset?: DataSetReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceSchema: Schema<Reference> = s.object<Reference>(
  {
    dataset: s.optional(s.lazy(() => dataSetReferenceSchema)),
  },
  { additionalProperties: s.json() },
);
