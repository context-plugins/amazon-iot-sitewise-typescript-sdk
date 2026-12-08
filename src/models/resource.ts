import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalResourceSchema, type PortalResource } from "./portal-resource.js";
import { projectResourceSchema, type ProjectResource } from "./project-resource.js";

export type Resource = {
  portal?: PortalResource;
  project?: ProjectResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    portal: s.optional(s.lazy(() => portalResourceSchema)),
    project: s.optional(s.lazy(() => projectResourceSchema)),
  },
  { additionalProperties: s.json() },
);
