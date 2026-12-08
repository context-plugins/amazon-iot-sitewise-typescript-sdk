import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disassociateDataSegmentEntrySchema,
  type DisassociateDataSegmentEntry,
} from "./disassociate-data-segment-entry.js";

export type DatasetsDataSegmentsDisassociateRequest = {
  /** The name of the workspace that contains the dataset. */
  workspaceName: string;
  /** The list of data segment entries to disassociate from the dataset. */
  disassociateDataSegmentEntries: DisassociateDataSegmentEntry[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request is idempotent.
   * If you retry a request that completed successfully using the same client token, the retry
   * succeeds without performing any further actions.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsDataSegmentsDisassociateRequestSchema: Schema<DatasetsDataSegmentsDisassociateRequest> =
  s.object<DatasetsDataSegmentsDisassociateRequest>(
    {
      workspaceName: s.string(),
      disassociateDataSegmentEntries: s.array(s.lazy(() => disassociateDataSegmentEntrySchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
