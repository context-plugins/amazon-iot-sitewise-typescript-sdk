import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Gateways20200301RequestUpdateGateway = {
  /** A unique name for the gateway. */
  gatewayName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gateways20200301RequestUpdateGatewaySchema: Schema<Gateways20200301RequestUpdateGateway> =
  s.object<Gateways20200301RequestUpdateGateway>(
    {
      gatewayName: s.string(),
    },
    { additionalProperties: s.json() },
  );
