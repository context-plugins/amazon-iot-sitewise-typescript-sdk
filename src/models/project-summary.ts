import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectSummary = {
  /** The ID of the project. */
  id: string;
  /** The name of the project. */
  name: string;
  /** The project's description. */
  description?: string;
  /** The date the project was created, in Unix epoch time. */
  creationDate?: Date;
  /** The date the project was last updated, in Unix epoch time. */
  lastUpdateDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectSummarySchema: Schema<ProjectSummary> = s.object<ProjectSummary>(
  {
    id: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastUpdateDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
