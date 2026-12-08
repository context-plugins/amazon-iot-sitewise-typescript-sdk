import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceStatusSchema, type WorkspaceStatus } from "./workspace-status.js";

export type UpdateWorkspaceResponse = {
  workspaceStatus: WorkspaceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkspaceResponseSchema: Schema<UpdateWorkspaceResponse> =
  s.object<UpdateWorkspaceResponse>(
    {
      workspaceStatus: workspaceStatusSchema,
    },
    { additionalProperties: s.json() },
  );
