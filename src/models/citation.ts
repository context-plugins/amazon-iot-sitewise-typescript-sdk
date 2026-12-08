import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentSchema, type Content } from "./content.js";
import { referenceSchema, type Reference } from "./reference.js";

export type Citation = {
  reference?: Reference;
  content?: Content;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationSchema: Schema<Citation> = s.object<Citation>(
  {
    reference: s.optional(s.lazy(() => referenceSchema)),
    content: s.optional(s.lazy(() => contentSchema)),
  },
  { additionalProperties: s.json() },
);
