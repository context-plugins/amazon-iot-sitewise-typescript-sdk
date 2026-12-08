import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolveToSchema, type ResolveTo } from "./resolve-to.js";

export type DescribeComputationModelExecutionSummaryResponse = {
  /** The ID of the computation model. */
  computationModelId: string;
  resolveTo?: ResolveTo;
  /** Contains the execution summary of the computation model. */
  computationModelExecutionSummary: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComputationModelExecutionSummaryResponseSchema: Schema<DescribeComputationModelExecutionSummaryResponse> =
  s.object<DescribeComputationModelExecutionSummaryResponse>(
    {
      computationModelId: s.string(),
      resolveTo: s.optional(s.lazy(() => resolveToSchema)),
      computationModelExecutionSummary: s.record(s.string(), s.string()),
    },
    { additionalProperties: s.json() },
  );
