import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capabilitySyncStatusUpdateGatewayCapabilityConfigurationResponseSchema,
  type CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse,
} from "./capability-sync-status-update-gateway-capability-configuration-response.js";

export type UpdateGatewayCapabilityConfigurationResponse = {
  /** The namespace of the gateway capability. */
  capabilityNamespace: string;
  /**
   * The synchronization status of the gateway capability configuration. The sync status can be one
   * of the following: IN_SYNC - The gateway is running with the latest configuration. OUT_OF_SYNC -
   * The gateway hasn't received the latest configuration. SYNC_FAILED - The gateway rejected the
   * latest configuration. UNKNOWN - The gateway hasn't reported its sync status. NOT_APPLICABLE -
   * The gateway doesn't support this capability. This is most common when integrating partner data
   * sources, because the data integration is handled externally by the partner. After you update a
   * capability configuration, its sy
   */
  capabilitySyncStatus: CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayCapabilityConfigurationResponseSchema: Schema<UpdateGatewayCapabilityConfigurationResponse> =
  s.object<UpdateGatewayCapabilityConfigurationResponse>(
    {
      capabilityNamespace: s.string(),
      capabilitySyncStatus: capabilitySyncStatusUpdateGatewayCapabilityConfigurationResponseSchema,
    },
    { additionalProperties: s.json() },
  );
