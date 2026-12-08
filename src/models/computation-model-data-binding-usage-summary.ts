import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchedDataBindingSchema, type MatchedDataBinding } from "./matched-data-binding.js";

export type ComputationModelDataBindingUsageSummary = {
  /**
   * The list of computation model IDs that use this data binding. This allows identification of all
   * computation models affected by changes to the referenced data source.
   */
  computationModelIds: string[];
  matchedDataBinding: MatchedDataBinding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelDataBindingUsageSummarySchema: Schema<ComputationModelDataBindingUsageSummary> =
  s.object<ComputationModelDataBindingUsageSummary>(
    {
      computationModelIds: s.array(s.string()),
      matchedDataBinding: matchedDataBindingSchema,
    },
    { additionalProperties: s.json() },
  );
