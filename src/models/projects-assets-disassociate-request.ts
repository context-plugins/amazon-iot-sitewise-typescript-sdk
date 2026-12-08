import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectsAssetsDisassociateRequest = {
  /** The IDs of the assets to be disassociated from the project. */
  assetIds: string[];
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsAssetsDisassociateRequestSchema: Schema<ProjectsAssetsDisassociateRequest> =
  s.object<ProjectsAssetsDisassociateRequest>(
    {
      assetIds: s.array(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
