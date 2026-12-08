import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProjectsAssetsAssociateRequest = {
  /** The IDs of the assets to be associated to the project. */
  assetIds: string[];
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectsAssetsAssociateRequestSchema: Schema<ProjectsAssetsAssociateRequest> =
  s.object<ProjectsAssetsAssociateRequest>(
    {
      assetIds: s.array(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
