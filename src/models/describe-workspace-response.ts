import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workspaceEncryptionConfigurationInfoSchema,
  type WorkspaceEncryptionConfigurationInfo,
} from "./workspace-encryption-configuration-info.js";
import { workspaceStatusSchema, type WorkspaceStatus } from "./workspace-status.js";

export type DescribeWorkspaceResponse = {
  /** The ARN of the workspace. */
  workspaceArn: string;
  /** The name of the workspace. */
  workspaceName: string;
  /** The description of the workspace. */
  workspaceDescription?: string;
  workspaceStatus: WorkspaceStatus;
  encryptionConfiguration?: WorkspaceEncryptionConfigurationInfo;
  /** The date the workspace was created, in Unix epoch time. */
  createdAt: Date;
  /** The date the workspace was last updated, in Unix epoch time. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWorkspaceResponseSchema: Schema<DescribeWorkspaceResponse> =
  s.object<DescribeWorkspaceResponse>(
    {
      workspaceArn: s.string(),
      workspaceName: s.string(),
      workspaceDescription: s.optional(s.string()),
      workspaceStatus: workspaceStatusSchema,
      encryptionConfiguration: s.optional(s.lazy(() => workspaceEncryptionConfigurationInfoSchema)),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
