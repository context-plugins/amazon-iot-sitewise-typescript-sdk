import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmsSchema, type Alarms } from "./alarms.js";
import { imageSchema, type Image } from "./image.js";
import { portalTypeEntrySchema, type PortalTypeEntry } from "./portal-type-entry.js";
import { portalTypeSchema, type PortalType } from "./portal-type.js";

export type PortalsRequestUpdatePortal = {
  /** A new friendly name for the portal. */
  portalName: string;
  /** A new description for the portal. */
  portalDescription?: string;
  /** The Amazon Web Services administrator's contact email address. */
  portalContactEmail: string;
  portalLogoImage?: Image;
  /**
   * The ARN of a service role that allows the portal's users to access your IoT SiteWise resources
   * on your behalf. For more information, see Using service roles for IoT SiteWise Monitor in the
   * IoT SiteWise User Guide.
   */
  roleArn: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** The email address that sends alarm notifications. */
  notificationSenderEmail?: string;
  alarms?: Alarms;
  /**
   * Define the type of portal. The value for IoT SiteWise Monitor (Classic) is SITEWISE_PORTAL_V1.
   * The value for IoT SiteWise Monitor (AI-aware) is SITEWISE_PORTAL_V2.
   */
  portalType?: PortalType;
  /**
   * The configuration entry associated with the specific portal type. The value for IoT SiteWise
   * Monitor (Classic) is SITEWISE_PORTAL_V1. The value for IoT SiteWise Monitor (AI-aware) is
   * SITEWISE_PORTAL_V2.
   */
  portalTypeConfiguration?: Record<string, PortalTypeEntry>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalsRequestUpdatePortalSchema: Schema<PortalsRequestUpdatePortal> =
  s.object<PortalsRequestUpdatePortal>(
    {
      portalName: s.string(),
      portalDescription: s.optional(s.string()),
      portalContactEmail: s.string(),
      portalLogoImage: s.optional(s.lazy(() => imageSchema)),
      roleArn: s.string(),
      clientToken: s.optional(s.string()),
      notificationSenderEmail: s.optional(s.string()),
      alarms: s.optional(s.lazy(() => alarmsSchema)),
      portalType: s.optional(s.lazy(() => portalTypeSchema)),
      portalTypeConfiguration: s.optional(
        s.record(
          s.string(),
          s.lazy(() => portalTypeEntrySchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
