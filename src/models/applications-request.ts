import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationsRequest = {
  /** Unique client token for idempotent request handling */
  clientToken?: string;
  /** Identity Center Instance ARN to create the application in */
  idcInstanceArn: string;
  /** Name of the workspace to associate with the underlying Application */
  workspaceName: string;
  /** Name of the application */
  name: string;
  /** Description of the application */
  description?: string;
  /** A list of key-value pairs that contain metadata for the application. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsRequestSchema: Schema<ApplicationsRequest> = s.object<ApplicationsRequest>(
  {
    clientToken: s.optional(s.string()),
    idcInstanceArn: s.string(),
    workspaceName: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
