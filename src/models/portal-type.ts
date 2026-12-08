import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Define the type of portal. The value for IoT SiteWise Monitor (Classic) is SITEWISE_PORTAL_V1.
 * The value for IoT SiteWise Monitor (AI-aware) is SITEWISE_PORTAL_V2.
 */
export const PortalType = {
  SitewisePortalV1: "SITEWISE_PORTAL_V1",
  SitewisePortalV2: "SITEWISE_PORTAL_V2",
} as const;
export type PortalType = (typeof PortalType)[keyof typeof PortalType] | (string & {});

export const portalTypeSchema: EnumSchema<PortalType> = s.enumOf<PortalType>(PortalType);
