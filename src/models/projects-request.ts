import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectsRequest = {
  /** The ID of the portal in which to create the project. */
  portalId: string;
  /** A friendly name for the project. */
  projectName: string;
  /** A description for the project. */
  projectDescription?: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that contain metadata for the project. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsRequestSchema: Schema<ProjectsRequest> = s.object<ProjectsRequest>(
  {
    portalId: s.string(),
    projectName: s.string(),
    projectDescription: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
