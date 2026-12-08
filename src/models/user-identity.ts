import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserIdentity = {
  /** The IAM Identity Center ID of the user. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdentitySchema: Schema<UserIdentity> = s.object<UserIdentity>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
