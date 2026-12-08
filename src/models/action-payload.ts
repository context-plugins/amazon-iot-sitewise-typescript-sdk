import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPayload = {
  /** The payload of the action in a JSON string. */
  stringValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPayloadSchema: Schema<ActionPayload> = s.object<ActionPayload>(
  {
    stringValue: s.string(),
  },
  { additionalProperties: s.json() },
);
