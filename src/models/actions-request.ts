import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionPayloadSchema, type ActionPayload } from "./action-payload.js";
import { resolveToSchema, type ResolveTo } from "./resolve-to.js";
import { targetResourceSchema, type TargetResource } from "./target-resource.js";

export type ActionsRequest = {
  targetResource: TargetResource;
  /** The ID of the action definition. */
  actionDefinitionId: string;
  actionPayload: ActionPayload;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  resolveTo?: ResolveTo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionsRequestSchema: Schema<ActionsRequest> = s.object<ActionsRequest>(
  {
    targetResource: targetResourceSchema,
    actionDefinitionId: s.string(),
    actionPayload: actionPayloadSchema,
    clientToken: s.optional(s.string()),
    resolveTo: s.optional(s.lazy(() => resolveToSchema)),
  },
  { additionalProperties: s.json() },
);
