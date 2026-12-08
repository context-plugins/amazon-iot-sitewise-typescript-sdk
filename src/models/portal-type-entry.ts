import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortalTypeEntry = {
  /**
   * The array of tools associated with the specified portal type. The possible values are ASSISTANT
   * and DASHBOARD.
   */
  portalTools?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalTypeEntrySchema: Schema<PortalTypeEntry> = s.object<PortalTypeEntry>(
  {
    portalTools: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
