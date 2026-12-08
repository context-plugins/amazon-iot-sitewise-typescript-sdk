import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessPolicyPermissionAccessPoliciesRequestSchema,
  type AccessPolicyPermissionAccessPoliciesRequest,
} from "./access-policy-permission-access-policies-request.js";
import { identitySchema, type Identity } from "./identity.js";
import { resourceSchema, type Resource } from "./resource.js";

export type AccessPoliciesRequest = {
  accessPolicyIdentity: Identity;
  accessPolicyResource: Resource;
  /**
   * The permission level for this access policy. Note that a project ADMINISTRATOR is also known as
   * a project owner.
   */
  accessPolicyPermission: AccessPolicyPermissionAccessPoliciesRequest;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that contain metadata for the access policy. For more information,
   * see Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPoliciesRequestSchema: Schema<AccessPoliciesRequest> = s.object<AccessPoliciesRequest>(
  {
    accessPolicyIdentity: identitySchema,
    accessPolicyResource: resourceSchema,
    accessPolicyPermission: accessPolicyPermissionAccessPoliciesRequestSchema,
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
