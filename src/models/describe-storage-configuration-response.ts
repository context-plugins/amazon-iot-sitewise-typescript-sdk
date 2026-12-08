import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationStatusSchema, type ConfigurationStatus } from "./configuration-status.js";
import {
  disassociatedDataStorageSchema,
  type DisassociatedDataStorage,
} from "./disassociated-data-storage.js";
import { multiLayerStorageSchema, type MultiLayerStorage } from "./multi-layer-storage.js";
import { retentionPeriodSchema, type RetentionPeriod } from "./retention-period.js";
import { storageTypeSchema, type StorageType } from "./storage-type.js";
import { warmTierRetentionPeriodSchema, type WarmTierRetentionPeriod } from "./warm-tier-retention-period.js";
import { warmTierSchema, type WarmTier } from "./warm-tier.js";

export type DescribeStorageConfigurationResponse = {
  /**
   * The storage tier that you specified for your data. The storageType parameter can be one of the
   * following values: SITEWISE_DEFAULT_STORAGE – IoT SiteWise saves your data into the hot tier.
   * The hot tier is a service-managed database. MULTI_LAYER_STORAGE – IoT SiteWise saves your data
   * in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.
   */
  storageType: StorageType;
  multiLayerStorage?: MultiLayerStorage;
  /**
   * Contains the storage configuration for time series (data streams) that aren't associated with
   * asset properties. The disassociatedDataStorage can be one of the following values: ENABLED –
   * IoT SiteWise accepts time series that aren't associated with asset properties. After the
   * disassociatedDataStorage is enabled, you can't disable it. DISABLED – IoT SiteWise doesn't
   * accept time series (data streams) that aren't associated with asset properties. For more
   * information, see Data streams in the IoT SiteWise User Guide.
   */
  disassociatedDataStorage?: DisassociatedDataStorage;
  retentionPeriod?: RetentionPeriod;
  configurationStatus: ConfigurationStatus;
  /** The date the storage configuration was last updated, in Unix epoch time. */
  lastUpdateDate?: Date;
  /**
   * A service managed storage tier optimized for analytical queries. It stores periodically
   * uploaded, buffered and historical data ingested with the CreaeBulkImportJob API.
   */
  warmTier?: WarmTier;
  warmTierRetentionPeriod?: WarmTierRetentionPeriod;
  /**
   * Describes the configuration for ingesting NULL and NaN data. By default the feature is allowed.
   * The feature is disallowed if the value is true.
   */
  disallowIngestNullNaN?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStorageConfigurationResponseSchema: Schema<DescribeStorageConfigurationResponse> =
  s.object<DescribeStorageConfigurationResponse>(
    {
      storageType: storageTypeSchema,
      multiLayerStorage: s.optional(s.lazy(() => multiLayerStorageSchema)),
      disassociatedDataStorage: s.optional(s.lazy(() => disassociatedDataStorageSchema)),
      retentionPeriod: s.optional(s.lazy(() => retentionPeriodSchema)),
      configurationStatus: configurationStatusSchema,
      lastUpdateDate: s.optional(s.dateTime()),
      warmTier: s.optional(s.lazy(() => warmTierSchema)),
      warmTierRetentionPeriod: s.optional(s.lazy(() => warmTierRetentionPeriodSchema)),
      disallowIngestNullNaN: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
