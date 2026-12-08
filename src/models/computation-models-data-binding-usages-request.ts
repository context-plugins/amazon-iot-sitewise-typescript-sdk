import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataBindingValueFilterSchema, type DataBindingValueFilter } from "./data-binding-value-filter.js";

export type ComputationModelsDataBindingUsagesRequest = {
  dataBindingValueFilter: DataBindingValueFilter;
  /** The token used for the next set of paginated results. */
  nextToken?: string;
  /** The maximum number of results returned for each paginated request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelsDataBindingUsagesRequestSchema: Schema<ComputationModelsDataBindingUsagesRequest> =
  s.object<ComputationModelsDataBindingUsagesRequest>(
    {
      dataBindingValueFilter: dataBindingValueFilterSchema,
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
