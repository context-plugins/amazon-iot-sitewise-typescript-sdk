import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compositionRelationshipSummarySchema,
  type CompositionRelationshipSummary,
} from "./composition-relationship-summary.js";

export type ListCompositionRelationshipsResponse = {
  /** A list that summarizes each composition relationship. */
  compositionRelationshipSummaries: CompositionRelationshipSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCompositionRelationshipsResponseSchema: Schema<ListCompositionRelationshipsResponse> =
  s.object<ListCompositionRelationshipsResponse>(
    {
      compositionRelationshipSummaries: s.array(s.lazy(() => compositionRelationshipSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
