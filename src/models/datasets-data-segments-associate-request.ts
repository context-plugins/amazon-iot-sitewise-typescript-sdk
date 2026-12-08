import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  associateDataSegmentEntrySchema,
  type AssociateDataSegmentEntry,
} from "./associate-data-segment-entry.js";

export type DatasetsDataSegmentsAssociateRequest = {
  /** The name of the workspace that contains the dataset. */
  workspaceName: string;
  /** The list of data segment entries to associate with the dataset. */
  associateDataSegmentEntries: AssociateDataSegmentEntry[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request is idempotent.
   * If you retry a request that completed successfully using the same client token, the retry
   * succeeds without performing any further actions.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsDataSegmentsAssociateRequestSchema: Schema<DatasetsDataSegmentsAssociateRequest> =
  s.object<DatasetsDataSegmentsAssociateRequest>(
    {
      workspaceName: s.string(),
      associateDataSegmentEntries: s.array(s.lazy(() => associateDataSegmentEntrySchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
