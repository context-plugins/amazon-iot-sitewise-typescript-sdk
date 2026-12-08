import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3AccessPointSourceSchema, type S3AccessPointSource } from "./s3-access-point-source.js";

/** Exactly one member is set. */
export type MountSource = {
  s3AccessPoint?: S3AccessPointSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mountSourceSchema: Schema<MountSource> = s.object<MountSource>(
  {
    s3AccessPoint: s.optional(s.lazy(() => s3AccessPointSourceSchema)),
  },
  { additionalProperties: s.json() },
);
