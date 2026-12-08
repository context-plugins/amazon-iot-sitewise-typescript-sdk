import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPolicyPermissionSchema, type AccessPolicyPermission } from "./access-policy-permission.js";
import { identitySchema, type Identity } from "./identity.js";
import { resourceSchema, type Resource } from "./resource.js";

export type DescribeAccessPolicyResponse = {
  /** The ID of the access policy. */
  accessPolicyId: string;
  /**
   * The ARN of the access policy, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}
   */
  accessPolicyArn: string;
  accessPolicyIdentity: Identity;
  accessPolicyResource: Resource;
  /**
   * The access policy permission. Note that a project ADMINISTRATOR is also known as a project
   * owner.
   */
  accessPolicyPermission: AccessPolicyPermission;
  /** The date the access policy was created, in Unix epoch time. */
  accessPolicyCreationDate: Date;
  /** The date the access policy was last updated, in Unix epoch time. */
  accessPolicyLastUpdateDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccessPolicyResponseSchema: Schema<DescribeAccessPolicyResponse> =
  s.object<DescribeAccessPolicyResponse>(
    {
      accessPolicyId: s.string(),
      accessPolicyArn: s.string(),
      accessPolicyIdentity: identitySchema,
      accessPolicyResource: resourceSchema,
      accessPolicyPermission: accessPolicyPermissionSchema,
      accessPolicyCreationDate: s.dateTime(),
      accessPolicyLastUpdateDate: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
