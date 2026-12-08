import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mountSourceSchema, type MountSource } from "./mount-source.js";

export type Mount = {
  /** A unique name for the mount within the task. */
  name: string;
  /**
   * The relative path under the service-owned mount root where this mount is attached inside the
   * container.
   */
  relativePath: string;
  /** Exactly one member is set. */
  source: MountSource;
  /** The type of storage used for the mount. @default "SHARED_STORAGE" */
  storageType?: "SHARED_STORAGE";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mountSchema: Schema<Mount> = s.object<Mount>(
  {
    name: s.string(),
    relativePath: s.string(),
    source: mountSourceSchema,
    storageType: s.defaulted(s.literal("SHARED_STORAGE"), "SHARED_STORAGE"),
  },
  { additionalProperties: s.json() },
);
