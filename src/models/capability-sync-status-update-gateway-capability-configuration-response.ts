import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The synchronization status of the gateway capability configuration. The sync status can be one of
 * the following: IN_SYNC - The gateway is running with the latest configuration. OUT_OF_SYNC - The
 * gateway hasn't received the latest configuration. SYNC_FAILED - The gateway rejected the latest
 * configuration. UNKNOWN - The gateway hasn't reported its sync status. NOT_APPLICABLE - The
 * gateway doesn't support this capability. This is most common when integrating partner data
 * sources, because the data integration is handled externally by the partner. After you update a
 * capability configuration, its sy
 */
export const CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse = {
  InSync: "IN_SYNC",
  OutOfSync: "OUT_OF_SYNC",
  SyncFailed: "SYNC_FAILED",
  Unknown: "UNKNOWN",
  NotApplicable: "NOT_APPLICABLE",
} as const;
export type CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse =
  | (typeof CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse)[keyof typeof CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse]
  | (string & {});

export const capabilitySyncStatusUpdateGatewayCapabilityConfigurationResponseSchema: EnumSchema<CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse> =
  s.enumOf<CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse>(
    CapabilitySyncStatusUpdateGatewayCapabilityConfigurationResponse,
  );
