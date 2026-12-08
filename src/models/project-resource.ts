import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectResource = {
  /** The ID of the project. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectResourceSchema: Schema<ProjectResource> = s.object<ProjectResource>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
