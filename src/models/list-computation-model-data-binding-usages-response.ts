import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computationModelDataBindingUsageSummarySchema,
  type ComputationModelDataBindingUsageSummary,
} from "./computation-model-data-binding-usage-summary.js";

export type ListComputationModelDataBindingUsagesResponse = {
  /**
   * A list of summaries describing the data binding usages across computation models. Each summary
   * includes the computation model IDs and the matched data binding details.
   */
  dataBindingUsageSummaries: ComputationModelDataBindingUsageSummary[];
  /**
   * The token for the next set of paginated results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listComputationModelDataBindingUsagesResponseSchema: Schema<ListComputationModelDataBindingUsagesResponse> =
  s.object<ListComputationModelDataBindingUsagesResponse>(
    {
      dataBindingUsageSummaries: s.array(s.lazy(() => computationModelDataBindingUsageSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
