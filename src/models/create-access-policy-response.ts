import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAccessPolicyResponse = {
  /** The ID of the access policy. */
  accessPolicyId: string;
  /**
   * The ARN of the access policy, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}
   */
  accessPolicyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccessPolicyResponseSchema: Schema<CreateAccessPolicyResponse> =
  s.object<CreateAccessPolicyResponse>(
    {
      accessPolicyId: s.string(),
      accessPolicyArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
