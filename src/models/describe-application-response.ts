import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type DescribeApplicationResponse = {
  /** ARN of the application */
  arn: string;
  /** Timestamp when the application was created */
  createdAt: string;
  /** DNS subdomain for the application */
  dnsSubdomain: string;
  /** Description of the application */
  description?: string;
  /** Unique identifier of the application */
  id: string;
  /** Identity Center Application ARN associated with this application */
  idcApplicationArn: string;
  /** Name of the application */
  name: string;
  /** Current status of the application */
  status: Status;
  /** Timestamp when the application was last updated */
  updatedAt: string;
  /** Name of the workspace this application belongs to */
  workspaceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationResponseSchema: Schema<DescribeApplicationResponse> =
  s.object<DescribeApplicationResponse>(
    {
      arn: s.string(),
      createdAt: s.string(),
      dnsSubdomain: s.string(),
      description: s.optional(s.string()),
      id: s.string(),
      idcApplicationArn: s.string(),
      name: s.string(),
      status: statusSchema,
      updatedAt: s.string(),
      workspaceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
