import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computationModelResolveToResourceSummarySchema,
  type ComputationModelResolveToResourceSummary,
} from "./computation-model-resolve-to-resource-summary.js";

export type ListComputationModelResolveToResourcesResponse = {
  /**
   * A list of summaries describing the distinct resources that this computation model resolves to
   * when actions were executed.
   */
  computationModelResolveToResourceSummaries: ComputationModelResolveToResourceSummary[];
  /**
   * The token for the next set of paginated results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComputationModelResolveToResourcesResponseSchema: Schema<ListComputationModelResolveToResourcesResponse> =
  s.object<ListComputationModelResolveToResourcesResponse>(
    {
      computationModelResolveToResourceSummaries: s.array(
        s.lazy(() => computationModelResolveToResourceSummarySchema),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
