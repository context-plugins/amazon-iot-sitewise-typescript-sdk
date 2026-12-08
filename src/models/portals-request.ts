import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmsSchema, type Alarms } from "./alarms.js";
import { imageFileSchema, type ImageFile } from "./image-file.js";
import {
  portalAuthModePortalsRequestSchema,
  type PortalAuthModePortalsRequest,
} from "./portal-auth-mode-portals-request.js";
import { portalTypeEntrySchema, type PortalTypeEntry } from "./portal-type-entry.js";
import { portalTypeSchema, type PortalType } from "./portal-type.js";

export type PortalsRequest = {
  /** A friendly name for the portal. */
  portalName: string;
  /** A description for the portal. */
  portalDescription?: string;
  /** The Amazon Web Services administrator's contact email address. */
  portalContactEmail: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  portalLogoImageFile?: ImageFile;
  /**
   * The ARN of a service role that allows the portal's users to access your IoT SiteWise resources
   * on your behalf. For more information, see Using service roles for IoT SiteWise Monitor in the
   * IoT SiteWise User Guide.
   */
  roleArn: string;
  /**
   * A list of key-value pairs that contain metadata for the portal. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /**
   * The service to use to authenticate users to the portal. Choose from the following options: SSO
   * – The portal uses IAM Identity Center to authenticate users and manage user permissions. Before
   * you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For
   * more information, see Enabling IAM Identity Center in the IoT SiteWise User Guide. This option
   * is only available in Amazon Web Services Regions other than the China Regions. IAM – The portal
   * uses Identity and Access Management to authenticate users and manage user permissions. You
   * can't change this value after y
   */
  portalAuthMode?: PortalAuthModePortalsRequest;
  /**
   * The email address that sends alarm notifications. If you use the IoT Events managed Lambda
   * function to manage your emails, you must verify the sender email address in Amazon SES.
   */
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

export const portalsRequestSchema: Schema<PortalsRequest> = s.object<PortalsRequest>(
  {
    portalName: s.string(),
    portalDescription: s.optional(s.string()),
    portalContactEmail: s.string(),
    clientToken: s.optional(s.string()),
    portalLogoImageFile: s.optional(s.lazy(() => imageFileSchema)),
    roleArn: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    portalAuthMode: s.optional(s.lazy(() => portalAuthModePortalsRequestSchema)),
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
