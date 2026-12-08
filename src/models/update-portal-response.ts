import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portalStatusSchema, type PortalStatus } from "./portal-status.js";

export type UpdatePortalResponse = {
  portalStatus: PortalStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePortalResponseSchema: Schema<UpdatePortalResponse> = s.object<UpdatePortalResponse>(
  {
    portalStatus: portalStatusSchema,
  },
  { additionalProperties: s.json() },
);
