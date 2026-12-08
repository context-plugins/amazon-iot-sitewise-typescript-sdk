import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetSummarySchema, type DatasetSummary } from "./dataset-summary.js";

export type ListDatasetsResponse = {
  /** A list that summarizes the dataset response. */
  datasetSummaries: DatasetSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** The name of the workspace. */
  workspaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatasetsResponseSchema: Schema<ListDatasetsResponse> = s.object<ListDatasetsResponse>(
  {
    datasetSummaries: s.array(s.lazy(() => datasetSummarySchema)),
    nextToken: s.optional(s.string()),
    workspaceName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
