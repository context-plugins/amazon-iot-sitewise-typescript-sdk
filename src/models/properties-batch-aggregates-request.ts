import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyAggregatesEntrySchema,
  type BatchGetAssetPropertyAggregatesEntry,
} from "./batch-get-asset-property-aggregates-entry.js";

export type PropertiesBatchAggregatesRequest = {
  /**
   * The list of asset property aggregate entries for the batch get request. You can specify up to
   * 16 entries per request.
   */
  entries: BatchGetAssetPropertyAggregatesEntry[];
  /** The token to be used for the next set of paginated results. */
  nextToken?: string;
  /**
   * The maximum number of results to return for each paginated request. A result set is returned in
   * the two cases, whichever occurs first. The size of the result set is equal to 1 MB. The number
   * of data points in the result set is equal to the value of maxResults. The maximum value of
   * maxResults is 4000.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertiesBatchAggregatesRequestSchema: Schema<PropertiesBatchAggregatesRequest> =
  s.object<PropertiesBatchAggregatesRequest>(
    {
      entries: s.array(s.lazy(() => batchGetAssetPropertyAggregatesEntrySchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
