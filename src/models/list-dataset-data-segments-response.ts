import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSegmentSummarySchema, type DataSegmentSummary } from "./data-segment-summary.js";

export type ListDatasetDataSegmentsResponse = {
  /** A list that summarizes each data segment. */
  dataSegments: DataSegmentSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetDataSegmentsResponseSchema: Schema<ListDatasetDataSegmentsResponse> =
  s.object<ListDatasetDataSegmentsResponse>(
    {
      dataSegments: s.array(s.lazy(() => dataSegmentSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
