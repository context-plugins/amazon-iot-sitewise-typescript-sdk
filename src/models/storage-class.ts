import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Storage type that determines I/O performance family and level. */
export const StorageClass = {
  Standard1: "STANDARD_1",
  Standard2: "STANDARD_2",
  Throughput1: "THROUGHPUT_1",
  Throughput2: "THROUGHPUT_2",
} as const;
export type StorageClass = (typeof StorageClass)[keyof typeof StorageClass] | (string & {});

export const storageClassSchema: EnumSchema<StorageClass> = s.enumOf<StorageClass>(StorageClass);
