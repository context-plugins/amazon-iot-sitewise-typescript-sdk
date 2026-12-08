import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProjectResponse = {
  /** The ID of the project. */
  projectId: string;
  /**
   * The ARN of the project, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}
   */
  projectArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProjectResponseSchema: Schema<CreateProjectResponse> = s.object<CreateProjectResponse>(
  {
    projectId: s.string(),
    projectArn: s.string(),
  },
  { additionalProperties: s.json() },
);
