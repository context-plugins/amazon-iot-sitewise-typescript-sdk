import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamUserIdentity = {
  /**
   * The ARN of the IAM user. For more information, see IAM ARNs in the IAM User Guide. If you
   * delete the IAM user, access policies that contain this identity include an empty arn. You can
   * delete the access policy for the IAM user that no longer exists.
   */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamUserIdentitySchema: Schema<IamUserIdentity> = s.object<IamUserIdentity>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
