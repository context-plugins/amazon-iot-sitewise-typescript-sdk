import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompositionRelationshipItem = {
  /** The ID of the component. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositionRelationshipItemSchema: Schema<CompositionRelationshipItem> =
  s.object<CompositionRelationshipItem>(
    {
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
