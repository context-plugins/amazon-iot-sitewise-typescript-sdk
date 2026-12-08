import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  compositionRelationshipItemSchema,
  type CompositionRelationshipItem,
} from "./composition-relationship-item.js";

export type CompositionDetails = {
  /** An array detailing the composition relationship for this composite model. */
  compositionRelationship?: CompositionRelationshipItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositionDetailsSchema: Schema<CompositionDetails> = s.object<CompositionDetails>(
  {
    compositionRelationship: s.optional(s.array(s.lazy(() => compositionRelationshipItemSchema))),
  },
  { additionalProperties: s.json() },
);
