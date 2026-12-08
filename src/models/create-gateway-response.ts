import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGatewayResponse = {
  /**
   * The ID of the gateway device. You can use this ID when you call other IoT SiteWise API
   * operations.
   */
  gatewayId: string;
  /**
   * The ARN of the gateway, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}
   */
  gatewayArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGatewayResponseSchema: Schema<CreateGatewayResponse> = s.object<CreateGatewayResponse>(
  {
    gatewayId: s.string(),
    gatewayArn: s.string(),
  },
  { additionalProperties: s.json() },
);
