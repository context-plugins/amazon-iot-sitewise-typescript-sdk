import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type ApplicationSummary = {
  /** ARN of the application */
  arn: string;
  /** Unique identifier of the application */
  id: string;
  /** Name of the application */
  name: string;
  /** Current status of the application */
  status: Status;
  /** Timestamp when the application was created */
  createdAt: string;
  /** Name of the workspace this application belongs to */
  workspaceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSummarySchema: Schema<ApplicationSummary> = s.object<ApplicationSummary>(
  {
    arn: s.string(),
    id: s.string(),
    name: s.string(),
    status: statusSchema,
    createdAt: s.string(),
    workspaceName: s.string(),
  },
  { additionalProperties: s.json() },
);
