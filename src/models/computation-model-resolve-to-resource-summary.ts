import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolveToSchema, type ResolveTo } from "./resolve-to.js";

export type ComputationModelResolveToResourceSummary = {
  resolveTo?: ResolveTo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelResolveToResourceSummarySchema: Schema<ComputationModelResolveToResourceSummary> =
  s.object<ComputationModelResolveToResourceSummary>(
    {
      resolveTo: s.optional(s.lazy(() => resolveToSchema)),
    },
    { additionalProperties: s.json() },
  );
