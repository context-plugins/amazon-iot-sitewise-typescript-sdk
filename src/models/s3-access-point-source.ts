import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3AccessPointSource = {
  /** The Amazon Resource Name (ARN) of the S3 access point. */
  accessPointArn: string;
  /** An optional key prefix to scope the mount to a subset of objects at the access point. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3AccessPointSourceSchema: Schema<S3AccessPointSource> = s.object<S3AccessPointSource>(
  {
    accessPointArn: s.string(),
    prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
