import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InterfaceRelationshipSummary = {
  /** The ID of the asset model that has the interface applied to it. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interfaceRelationshipSummarySchema: Schema<InterfaceRelationshipSummary> =
  s.object<InterfaceRelationshipSummary>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
