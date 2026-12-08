import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayCapabilitySummarySchema,
  type GatewayCapabilitySummary,
} from "./gateway-capability-summary.js";
import { gatewayPlatformSchema, type GatewayPlatform } from "./gateway-platform.js";

export type DescribeGatewayResponse = {
  /** The ID of the gateway device. */
  gatewayId: string;
  /** The name of the gateway. */
  gatewayName: string;
  /**
   * The ARN of the gateway, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}
   */
  gatewayArn: string;
  gatewayPlatform?: GatewayPlatform;
  /**
   * The version of the gateway. A value of 3 indicates an MQTT-enabled, V3 gateway, while 2
   * indicates a Classic streams, V2 gateway.
   */
  gatewayVersion?: string;
  /**
   * A list of gateway capability summaries that each contain a namespace and status. Each gateway
   * capability defines data sources for the gateway. To retrieve a capability configuration's
   * definition, use DescribeGatewayCapabilityConfiguration.
   */
  gatewayCapabilitySummaries: GatewayCapabilitySummary[];
  /** The date the gateway was created, in Unix epoch time. */
  creationDate: Date;
  /** The date the gateway was last updated, in Unix epoch time. */
  lastUpdateDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGatewayResponseSchema: Schema<DescribeGatewayResponse> =
  s.object<DescribeGatewayResponse>(
    {
      gatewayId: s.string(),
      gatewayName: s.string(),
      gatewayArn: s.string(),
      gatewayPlatform: s.optional(s.lazy(() => gatewayPlatformSchema)),
      gatewayVersion: s.optional(s.string()),
      gatewayCapabilitySummaries: s.array(s.lazy(() => gatewayCapabilitySummarySchema)),
      creationDate: s.dateTime(),
      lastUpdateDate: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
