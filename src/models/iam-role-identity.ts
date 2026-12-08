import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamRoleIdentity = {
  /** The ARN of the IAM role. For more information, see IAM ARNs in the IAM User Guide. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamRoleIdentitySchema: Schema<IamRoleIdentity> = s.object<IamRoleIdentity>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
