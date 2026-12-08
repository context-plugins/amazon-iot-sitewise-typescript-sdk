import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The storage tier that you specified for your data. The storageType parameter can be one of the
 * following values: SITEWISE_DEFAULT_STORAGE – IoT SiteWise saves your data into the hot tier. The
 * hot tier is a service-managed database. MULTI_LAYER_STORAGE – IoT SiteWise saves your data in
 * both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.
 */
export const StorageType = {
  SitewiseDefaultStorage: "SITEWISE_DEFAULT_STORAGE",
  MultiLayerStorage: "MULTI_LAYER_STORAGE",
} as const;
export type StorageType = (typeof StorageType)[keyof typeof StorageType] | (string & {});

export const storageTypeSchema: EnumSchema<StorageType> = s.enumOf<StorageType>(StorageType);
