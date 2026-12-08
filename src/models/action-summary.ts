import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolveToSchema, type ResolveTo } from "./resolve-to.js";
import { targetResourceSchema, type TargetResource } from "./target-resource.js";

export type ActionSummary = {
  /** The ID of the action. */
  actionId?: string;
  /** The ID of the action definition. */
  actionDefinitionId?: string;
  targetResource?: TargetResource;
  resolveTo?: ResolveTo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSummarySchema: Schema<ActionSummary> = s.object<ActionSummary>(
  {
    actionId: s.optional(s.string()),
    actionDefinitionId: s.optional(s.string()),
    targetResource: s.optional(s.lazy(() => targetResourceSchema)),
    resolveTo: s.optional(s.lazy(() => resolveToSchema)),
  },
  { additionalProperties: s.json() },
);
