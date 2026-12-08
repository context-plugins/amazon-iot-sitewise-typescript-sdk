import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDefinition = {
  /** The ID of the action definition. */
  actionDefinitionId: string;
  /** The name of the action definition. */
  actionName: string;
  /** The type of the action definition. */
  actionType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDefinitionSchema: Schema<ActionDefinition> = s.object<ActionDefinition>(
  {
    actionDefinitionId: s.string(),
    actionName: s.string(),
    actionType: s.string(),
  },
  { additionalProperties: s.json() },
);
