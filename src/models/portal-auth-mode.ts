import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The service to use to authenticate users to the portal. */
export const PortalAuthMode = {
  Iam: "IAM",
  Sso: "SSO",
} as const;
export type PortalAuthMode = (typeof PortalAuthMode)[keyof typeof PortalAuthMode] | (string & {});

export const portalAuthModeSchema: EnumSchema<PortalAuthMode> = s.enumOf<PortalAuthMode>(PortalAuthMode);
