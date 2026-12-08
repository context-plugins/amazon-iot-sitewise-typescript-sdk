import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupIdentity = {
  /** The IAM Identity Center ID of the group. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupIdentitySchema: Schema<GroupIdentity> = s.object<GroupIdentity>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
