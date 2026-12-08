import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyValueHistoryEntrySchema,
  type BatchGetAssetPropertyValueHistoryEntry,
} from "./batch-get-asset-property-value-history-entry.js";

export type PropertiesBatchHistoryRequest = {
  /**
   * The list of asset property historical value entries for the batch get request. You can specify
   * up to 16 entries per request.
   */
  entries: BatchGetAssetPropertyValueHistoryEntry[];
  /** The token to be used for the next set of paginated results. */
  nextToken?: string;
  /**
   * The maximum number of results to return for each paginated request. A result set is returned in
   * the two cases, whichever occurs first. The size of the result set is equal to 4 MB. The number
   * of data points in the result set is equal to the value of maxResults. The maximum value of
   * maxResults is 20000.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertiesBatchHistoryRequestSchema: Schema<PropertiesBatchHistoryRequest> =
  s.object<PropertiesBatchHistoryRequest>(
    {
      entries: s.array(s.lazy(() => batchGetAssetPropertyValueHistoryEntrySchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
