import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Contains the storage configuration for time series (data streams) that aren't associated with
 * asset properties. The disassociatedDataStorage can be one of the following values: ENABLED – IoT
 * SiteWise accepts time series that aren't associated with asset properties. After the
 * disassociatedDataStorage is enabled, you can't disable it. DISABLED – IoT SiteWise doesn't accept
 * time series (data streams) that aren't associated with asset properties. For more information,
 * see Data streams in the IoT SiteWise User Guide.
 */
export const DisassociatedDataStorage = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DisassociatedDataStorage =
  | (typeof DisassociatedDataStorage)[keyof typeof DisassociatedDataStorage]
  | (string & {});

export const disassociatedDataStorageSchema: EnumSchema<DisassociatedDataStorage> =
  s.enumOf<DisassociatedDataStorage>(DisassociatedDataStorage);
