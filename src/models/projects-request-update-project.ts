import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectsRequestUpdateProject = {
  /** A new friendly name for the project. */
  projectName: string;
  /** A new description for the project. */
  projectDescription?: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsRequestUpdateProjectSchema: Schema<ProjectsRequestUpdateProject> =
  s.object<ProjectsRequestUpdateProject>(
    {
      projectName: s.string(),
      projectDescription: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
