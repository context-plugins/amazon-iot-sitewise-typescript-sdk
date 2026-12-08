import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSegmentRelationshipSummarySchema,
  type DataSegmentRelationshipSummary,
} from "./data-segment-relationship-summary.js";

export type ListDatasetDataSegmentRelationshipsResponse = {
  /** A list that summarizes each data segment relationship. */
  dataSegmentRelationshipSummaries: DataSegmentRelationshipSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetDataSegmentRelationshipsResponseSchema: Schema<ListDatasetDataSegmentRelationshipsResponse> =
  s.object<ListDatasetDataSegmentRelationshipsResponse>(
    {
      dataSegmentRelationshipSummaries: s.array(s.lazy(() => dataSegmentRelationshipSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
