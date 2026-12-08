import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workspaceEncryptionConfigurationSchema,
  type WorkspaceEncryptionConfiguration,
} from "./workspace-encryption-configuration.js";

export type WorkspacesRequest = {
  /** The name of the workspace to create. */
  workspaceName: string;
  /** A description for the workspace. */
  workspaceDescription?: string;
  encryptionConfiguration: WorkspaceEncryptionConfiguration;
  /**
   * A list of key-value pairs that contain metadata for the workspace. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request is idempotent.
   * If you retry a request that completed successfully using the same client token, the retry
   * succeeds without performing any further actions.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesRequestSchema: Schema<WorkspacesRequest> = s.object<WorkspacesRequest>(
  {
    workspaceName: s.string(),
    workspaceDescription: s.optional(s.string()),
    encryptionConfiguration: workspaceEncryptionConfigurationSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
