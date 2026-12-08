import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupIdentitySchema, type GroupIdentity } from "./group-identity.js";
import { iamRoleIdentitySchema, type IamRoleIdentity } from "./iam-role-identity.js";
import { iamUserIdentitySchema, type IamUserIdentity } from "./iam-user-identity.js";
import { userIdentitySchema, type UserIdentity } from "./user-identity.js";

export type Identity = {
  user?: UserIdentity;
  group?: GroupIdentity;
  iamUser?: IamUserIdentity;
  iamRole?: IamRoleIdentity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitySchema: Schema<Identity> = s.object<Identity>(
  {
    user: s.optional(s.lazy(() => userIdentitySchema)),
    group: s.optional(s.lazy(() => groupIdentitySchema)),
    iamUser: s.optional(s.lazy(() => iamUserIdentitySchema)),
    iamRole: s.optional(s.lazy(() => iamRoleIdentitySchema)),
  },
  { additionalProperties: s.json() },
);
