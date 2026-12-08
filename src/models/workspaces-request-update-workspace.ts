import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workspaceEncryptionConfigurationSchema,
  type WorkspaceEncryptionConfiguration,
} from "./workspace-encryption-configuration.js";

export type WorkspacesRequestUpdateWorkspace = {
  /** A new description for the workspace. */
  workspaceDescription?: string;
  encryptionConfiguration?: WorkspaceEncryptionConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request is idempotent.
   * If you retry a request that completed successfully using the same client token, the retry
   * succeeds without performing any further actions.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesRequestUpdateWorkspaceSchema: Schema<WorkspacesRequestUpdateWorkspace> =
  s.object<WorkspacesRequestUpdateWorkspace>(
    {
      workspaceDescription: s.optional(s.string()),
      encryptionConfiguration: s.optional(s.lazy(() => workspaceEncryptionConfigurationSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
