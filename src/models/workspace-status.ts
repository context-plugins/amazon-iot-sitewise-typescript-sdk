import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsIoTSiteWiseWorkspacesApiSchema,
  type StateAwsIoTSiteWiseWorkspacesApi,
} from "./state-aws-io-tsite-wise-workspaces-api.js";
import { workspaceErrorDetailsSchema, type WorkspaceErrorDetails } from "./workspace-error-details.js";

export type WorkspaceStatus = {
  /** The current state of the workspace. */
  state: StateAwsIoTSiteWiseWorkspacesApi;
  error?: WorkspaceErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceStatusSchema: Schema<WorkspaceStatus> = s.object<WorkspaceStatus>(
  {
    state: stateAwsIoTSiteWiseWorkspacesApiSchema,
    error: s.optional(s.lazy(() => workspaceErrorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
