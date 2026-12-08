import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalStatusSchema, type PortalStatus } from "./portal-status.js";

export type CreatePortalResponse = {
  /** The ID of the created portal. */
  portalId: string;
  /**
   * The ARN of the portal, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}
   */
  portalArn: string;
  /**
   * The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use
   * IAM Identity Center for authentication. For portals that use IAM for authentication, you must
   * use the IoT SiteWise console to get a URL that you can use to access the portal.
   */
  portalStartUrl: string;
  portalStatus: PortalStatus;
  /** The associated IAM Identity Center application ID, if the portal uses IAM Identity Center. */
  ssoApplicationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPortalResponseSchema: Schema<CreatePortalResponse> = s.object<CreatePortalResponse>(
  {
    portalId: s.string(),
    portalArn: s.string(),
    portalStartUrl: s.string(),
    portalStatus: portalStatusSchema,
    ssoApplicationId: s.string(),
  },
  { additionalProperties: s.json() },
);
