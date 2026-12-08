import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A service managed storage tier optimized for analytical queries. It stores periodically uploaded,
 * buffered and historical data ingested with the CreaeBulkImportJob API.
 */
export const WarmTier = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type WarmTier = (typeof WarmTier)[keyof typeof WarmTier] | (string & {});

export const warmTierSchema: EnumSchema<WarmTier> = s.enumOf<WarmTier>(WarmTier);
