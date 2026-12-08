import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalStatusSchema, type PortalStatus } from "./portal-status.js";
import { portalTypeSchema, type PortalType } from "./portal-type.js";

export type PortalSummary = {
  /** The ID of the portal. */
  id: string;
  /** The name of the portal. */
  name: string;
  /** The portal's description. */
  description?: string;
  /**
   * The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use
   * IAM Identity Center for authentication. For portals that use IAM for authentication, you must
   * use the IoT SiteWise console to get a URL that you can use to access the portal.
   */
  startUrl: string;
  /** The date the portal was created, in Unix epoch time. */
  creationDate?: Date;
  /** The date the portal was last updated, in Unix epoch time. */
  lastUpdateDate?: Date;
  /**
   * The ARN of the service role that allows the portal's users to access your IoT SiteWise
   * resources on your behalf. For more information, see Using service roles for IoT SiteWise
   * Monitor in the IoT SiteWise User Guide.
   */
  roleArn?: string;
  status: PortalStatus;
  /**
   * Define the type of portal. The value for IoT SiteWise Monitor (Classic) is SITEWISE_PORTAL_V1.
   * The value for IoT SiteWise Monitor (AI-aware) is SITEWISE_PORTAL_V2.
   */
  portalType?: PortalType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalSummarySchema: Schema<PortalSummary> = s.object<PortalSummary>(
  {
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    startUrl: s.string(),
    creationDate: s.optional(s.dateTime()),
    lastUpdateDate: s.optional(s.dateTime()),
    roleArn: s.optional(s.string()),
    status: portalStatusSchema,
    portalType: s.optional(s.lazy(() => portalTypeSchema)),
  },
  { additionalProperties: s.json() },
);
