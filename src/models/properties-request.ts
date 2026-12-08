import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  putAssetPropertyValueEntrySchema,
  type PutAssetPropertyValueEntry,
} from "./put-asset-property-value-entry.js";

export type PropertiesRequest = {
  /**
   * This setting enables partial ingestion at entry-level. If set to true, we ingest all TQVs not
   * resulting in an error. If set to false, an invalid TQV fails ingestion of the entire entry that
   * contains it.
   */
  enablePartialEntryProcessing?: boolean;
  /**
   * The list of asset property value entries for the batch put request. You can specify up to 10
   * entries per request.
   */
  entries: PutAssetPropertyValueEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertiesRequestSchema: Schema<PropertiesRequest> = s.object<PropertiesRequest>(
  {
    enablePartialEntryProcessing: s.optional(s.boolean()),
    entries: s.array(s.lazy(() => putAssetPropertyValueEntrySchema)),
  },
  { additionalProperties: s.json() },
);
