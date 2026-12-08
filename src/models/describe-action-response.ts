import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionPayloadSchema, type ActionPayload } from "./action-payload.js";
import { resolveToSchema, type ResolveTo } from "./resolve-to.js";
import { targetResourceSchema, type TargetResource } from "./target-resource.js";

export type DescribeActionResponse = {
  /** The ID of the action. */
  actionId: string;
  targetResource: TargetResource;
  /** The ID of the action definition. */
  actionDefinitionId: string;
  actionPayload: ActionPayload;
  /** The time the action was executed. */
  executionTime: Date;
  resolveTo?: ResolveTo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeActionResponseSchema: Schema<DescribeActionResponse> = s.object<DescribeActionResponse>(
  {
    actionId: s.string(),
    targetResource: targetResourceSchema,
    actionDefinitionId: s.string(),
    actionPayload: actionPayloadSchema,
    executionTime: s.dateTime(),
    resolveTo: s.optional(s.lazy(() => resolveToSchema)),
  },
  { additionalProperties: s.json() },
);
