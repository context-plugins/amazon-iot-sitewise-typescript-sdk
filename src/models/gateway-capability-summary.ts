import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySyncStatusSchema, type CapabilitySyncStatus } from "./capability-sync-status.js";

export type GatewayCapabilitySummary = {
  /**
   * The namespace of the capability configuration. For example, if you configure OPC UA sources for
   * an MQTT-enabled gateway, your OPC-UA capability configuration has the namespace
   * iotsitewise:opcuacollector:3.
   */
  capabilityNamespace: string;
  /**
   * The synchronization status of the gateway capability configuration. The sync status can be one
   * of the following: IN_SYNC - The gateway is running with the latest configuration. OUT_OF_SYNC -
   * The gateway hasn't received the latest configuration. SYNC_FAILED - The gateway rejected the
   * latest configuration. UNKNOWN - The gateway hasn't reported its sync status. NOT_APPLICABLE -
   * The gateway doesn't support this capability. This is most common when integrating partner data
   * sources, because the data integration is handled externally by the partner.
   */
  capabilitySyncStatus: CapabilitySyncStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayCapabilitySummarySchema: Schema<GatewayCapabilitySummary> =
  s.object<GatewayCapabilitySummary>(
    {
      capabilityNamespace: s.string(),
      capabilitySyncStatus: capabilitySyncStatusSchema,
    },
    { additionalProperties: s.json() },
  );
