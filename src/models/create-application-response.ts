import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type CreateApplicationResponse = {
  /** ARN of the application */
  arn: string;
  /** Unique identifier of the application */
  id: string;
  /** DNS subdomain for the application */
  dnsSubdomain: string;
  /** Name of the application */
  name: string;
  /** Current status of the application */
  status: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationResponseSchema: Schema<CreateApplicationResponse> =
  s.object<CreateApplicationResponse>(
    {
      arn: s.string(),
      id: s.string(),
      dnsSubdomain: s.string(),
      name: s.string(),
      status: statusSchema,
    },
    { additionalProperties: s.json() },
  );
