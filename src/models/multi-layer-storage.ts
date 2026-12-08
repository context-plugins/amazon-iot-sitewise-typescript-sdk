import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerManagedS3StorageSchema,
  type CustomerManagedS3Storage,
} from "./customer-managed-s3-storage.js";

export type MultiLayerStorage = {
  customerManagedS3Storage: CustomerManagedS3Storage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiLayerStorageSchema: Schema<MultiLayerStorage> = s.object<MultiLayerStorage>(
  {
    customerManagedS3Storage: customerManagedS3StorageSchema,
  },
  { additionalProperties: s.json() },
);
