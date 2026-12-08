import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmsSchema, type Alarms } from "./alarms.js";
import { imageLocationSchema, type ImageLocation } from "./image-location.js";
import { portalAuthModeSchema, type PortalAuthMode } from "./portal-auth-mode.js";
import { portalStatusSchema, type PortalStatus } from "./portal-status.js";
import { portalTypeEntrySchema, type PortalTypeEntry } from "./portal-type-entry.js";
import { portalTypeSchema, type PortalType } from "./portal-type.js";

export type DescribePortalResponse = {
  /** The ID of the portal. */
  portalId: string;
  /**
   * The ARN of the portal, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}
   */
  portalArn: string;
  /** The name of the portal. */
  portalName: string;
  /** The portal's description. */
  portalDescription?: string;
  /**
   * The IAM Identity Center application generated client ID (used with IAM Identity Center API
   * operations). IoT SiteWise includes portalClientId for only portals that use IAM Identity Center
   * to authenticate users.
   */
  portalClientId: string;
  /**
   * The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use
   * IAM Identity Center for authentication. For portals that use IAM for authentication, you must
   * use the IoT SiteWise console to get a URL that you can use to access the portal.
   */
  portalStartUrl: string;
  /** The Amazon Web Services administrator's contact email address. */
  portalContactEmail: string;
  portalStatus: PortalStatus;
  /** The date the portal was created, in Unix epoch time. */
  portalCreationDate: Date;
  /** The date the portal was last updated, in Unix epoch time. */
  portalLastUpdateDate: Date;
  portalLogoImageLocation?: ImageLocation;
  /**
   * The ARN of the service role that allows the portal's users to access your IoT SiteWise
   * resources on your behalf. For more information, see Using service roles for IoT SiteWise
   * Monitor in the IoT SiteWise User Guide.
   */
  roleArn?: string;
  /** The service to use to authenticate users to the portal. */
  portalAuthMode?: PortalAuthMode;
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

export const describePortalResponseSchema: Schema<DescribePortalResponse> = s.object<DescribePortalResponse>(
  {
    portalId: s.string(),
    portalArn: s.string(),
    portalName: s.string(),
    portalDescription: s.optional(s.string()),
    portalClientId: s.string(),
    portalStartUrl: s.string(),
    portalContactEmail: s.string(),
    portalStatus: portalStatusSchema,
    portalCreationDate: s.dateTime(),
    portalLastUpdateDate: s.dateTime(),
    portalLogoImageLocation: s.optional(s.lazy(() => imageLocationSchema)),
    roleArn: s.optional(s.string()),
    portalAuthMode: s.optional(s.lazy(() => portalAuthModeSchema)),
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
