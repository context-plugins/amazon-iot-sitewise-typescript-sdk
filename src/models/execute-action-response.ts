import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecuteActionResponse = {
  /** The ID of the action. */
  actionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeActionResponseSchema: Schema<ExecuteActionResponse> = s.object<ExecuteActionResponse>(
  {
    actionId: s.string(),
  },
  { additionalProperties: s.json() },
);
