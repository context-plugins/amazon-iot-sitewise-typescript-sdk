import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteDataSegmentEntrySchema, type DeleteDataSegmentEntry } from "./delete-data-segment-entry.js";

export type DatasetsDataSegmentsBatchDeleteRequest = {
  /** The name of the workspace that contains the dataset. */
  workspaceName: string;
  /** The list of data segment entries to delete. */
  deleteDataSegmentEntries: DeleteDataSegmentEntry[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request is idempotent.
   * If you retry a request that completed successfully using the same client token, the retry
   * succeeds without performing any further actions.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsDataSegmentsBatchDeleteRequestSchema: Schema<DatasetsDataSegmentsBatchDeleteRequest> =
  s.object<DatasetsDataSegmentsBatchDeleteRequest>(
    {
      workspaceName: s.string(),
      deleteDataSegmentEntries: s.array(s.lazy(() => deleteDataSegmentEntrySchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
