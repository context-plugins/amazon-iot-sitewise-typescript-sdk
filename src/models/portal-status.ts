import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitorErrorDetailsSchema, type MonitorErrorDetails } from "./monitor-error-details.js";
import {
  stateAwsIoTSiteWisePortalsApiSchema,
  type StateAwsIoTSiteWisePortalsApi,
} from "./state-aws-io-tsite-wise-portals-api.js";

export type PortalStatus = {
  /** The current state of the portal. */
  state: StateAwsIoTSiteWisePortalsApi;
  error?: MonitorErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portalStatusSchema: Schema<PortalStatus> = s.object<PortalStatus>(
  {
    state: stateAwsIoTSiteWisePortalsApiSchema,
    error: s.optional(s.lazy(() => monitorErrorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
