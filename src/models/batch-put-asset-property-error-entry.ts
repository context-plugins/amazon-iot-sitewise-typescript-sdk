import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchPutAssetPropertyErrorSchema,
  type BatchPutAssetPropertyError,
} from "./batch-put-asset-property-error.js";

export type BatchPutAssetPropertyErrorEntry = {
  /** The ID of the failed entry. */
  entryId: string;
  /** The list of update property value errors. */
  errors: BatchPutAssetPropertyError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutAssetPropertyErrorEntrySchema: Schema<BatchPutAssetPropertyErrorEntry> =
  s.object<BatchPutAssetPropertyErrorEntry>(
    {
      entryId: s.string(),
      errors: s.array(s.lazy(() => batchPutAssetPropertyErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
