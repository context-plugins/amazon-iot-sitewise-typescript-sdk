import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceStatusSchema, type WorkspaceStatus } from "./workspace-status.js";

export type WorkspaceSummary = {
  /** The name of the workspace. */
  name: string;
  /** The ARN of the workspace. */
  arn: string;
  status: WorkspaceStatus;
  /** The date the workspace was created, in Unix epoch time. */
  createdAt: Date;
  /** The date the workspace was last updated, in Unix epoch time. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceSummarySchema: Schema<WorkspaceSummary> = s.object<WorkspaceSummary>(
  {
    name: s.string(),
    arn: s.string(),
    status: workspaceStatusSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
