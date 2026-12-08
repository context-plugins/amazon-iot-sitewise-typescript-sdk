import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The permissions for the access policy. Note that a project ADMINISTRATOR is also known as a
 * project owner.
 */
export const Permission = {
  Administrator: "ADMINISTRATOR",
  Viewer: "VIEWER",
} as const;
export type Permission = (typeof Permission)[keyof typeof Permission] | (string & {});

export const permissionSchema: EnumSchema<Permission> = s.enumOf<Permission>(Permission);
