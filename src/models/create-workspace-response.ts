import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceStatusSchema, type WorkspaceStatus } from "./workspace-status.js";

export type CreateWorkspaceResponse = {
  /** The name of the workspace. */
  workspaceName: string;
  /** The ARN of the workspace. */
  workspaceArn: string;
  workspaceStatus: WorkspaceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkspaceResponseSchema: Schema<CreateWorkspaceResponse> =
  s.object<CreateWorkspaceResponse>(
    {
      workspaceName: s.string(),
      workspaceArn: s.string(),
      workspaceStatus: workspaceStatusSchema,
    },
    { additionalProperties: s.json() },
  );
