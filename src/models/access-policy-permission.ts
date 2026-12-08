import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The access policy permission. Note that a project ADMINISTRATOR is also known as a project owner.
 */
export const AccessPolicyPermission = {
  Administrator: "ADMINISTRATOR",
  Viewer: "VIEWER",
} as const;
export type AccessPolicyPermission =
  | (typeof AccessPolicyPermission)[keyof typeof AccessPolicyPermission]
  | (string & {});

export const accessPolicyPermissionSchema: EnumSchema<AccessPolicyPermission> =
  s.enumOf<AccessPolicyPermission>(AccessPolicyPermission);
