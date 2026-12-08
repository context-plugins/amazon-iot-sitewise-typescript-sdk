import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyValueEntrySchema,
  type BatchGetAssetPropertyValueEntry,
} from "./batch-get-asset-property-value-entry.js";

export type PropertiesBatchLatestRequest = {
  /**
   * The list of asset property value entries for the batch get request. You can specify up to 128
   * entries per request.
   */
  entries: BatchGetAssetPropertyValueEntry[];
  /** The token to be used for the next set of paginated results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertiesBatchLatestRequestSchema: Schema<PropertiesBatchLatestRequest> =
  s.object<PropertiesBatchLatestRequest>(
    {
      entries: s.array(s.lazy(() => batchGetAssetPropertyValueEntrySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
