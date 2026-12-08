import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The permission level for this access policy. Note that a project ADMINISTRATOR is also known as a
 * project owner.
 */
export const AccessPolicyPermissionAccessPoliciesRequest = {
  Administrator: "ADMINISTRATOR",
  Viewer: "VIEWER",
} as const;
export type AccessPolicyPermissionAccessPoliciesRequest =
  | (typeof AccessPolicyPermissionAccessPoliciesRequest)[keyof typeof AccessPolicyPermissionAccessPoliciesRequest]
  | (string & {});

export const accessPolicyPermissionAccessPoliciesRequestSchema: EnumSchema<AccessPolicyPermissionAccessPoliciesRequest> =
  s.enumOf<AccessPolicyPermissionAccessPoliciesRequest>(AccessPolicyPermissionAccessPoliciesRequest);
