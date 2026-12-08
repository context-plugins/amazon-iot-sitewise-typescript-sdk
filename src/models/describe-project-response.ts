import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeProjectResponse = {
  /** The ID of the project. */
  projectId: string;
  /**
   * The ARN of the project, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}
   */
  projectArn: string;
  /** The name of the project. */
  projectName: string;
  /** The ID of the portal that the project is in. */
  portalId: string;
  /** The project's description. */
  projectDescription?: string;
  /** The date the project was created, in Unix epoch time. */
  projectCreationDate: Date;
  /** The date the project was last updated, in Unix epoch time. */
  projectLastUpdateDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProjectResponseSchema: Schema<DescribeProjectResponse> =
  s.object<DescribeProjectResponse>(
    {
      projectId: s.string(),
      projectArn: s.string(),
      projectName: s.string(),
      portalId: s.string(),
      projectDescription: s.optional(s.string()),
      projectCreationDate: s.dateTime(),
      projectLastUpdateDate: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
