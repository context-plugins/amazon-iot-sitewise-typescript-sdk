import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalStatusSchema, type PortalStatus } from "./portal-status.js";

export type DeletePortalResponse = {
  portalStatus: PortalStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePortalResponseSchema: Schema<DeletePortalResponse> = s.object<DeletePortalResponse>(
  {
    portalStatus: portalStatusSchema,
  },
  { additionalProperties: s.json() },
);
