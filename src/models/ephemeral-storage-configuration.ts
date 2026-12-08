import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageClassSchema, type StorageClass } from "./storage-class.js";

export type EphemeralStorageConfiguration = {
  /** Storage type that determines I/O performance family and level. */
  storageClass: StorageClass;
  /** Storage volume size in GiB. */
  storageSizeInGiB: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ephemeralStorageConfigurationSchema: Schema<EphemeralStorageConfiguration> =
  s.object<EphemeralStorageConfiguration>(
    {
      storageClass: storageClassSchema,
      storageSizeInGiB: s.int(),
    },
    { additionalProperties: s.json() },
  );
