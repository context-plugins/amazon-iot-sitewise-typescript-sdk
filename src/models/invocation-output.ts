import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationSchema, type Citation } from "./citation.js";

export type InvocationOutput = {
  /** The text message of the SiteWise Assistant's response. */
  message?: string;
  /** A list of citations, and related information for the SiteWise Assistant's response. */
  citations?: Citation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationOutputSchema: Schema<InvocationOutput> = s.object<InvocationOutput>(
  {
    message: s.optional(s.string()),
    citations: s.optional(s.array(s.lazy(() => citationSchema))),
  },
  { additionalProperties: s.json() },
);
