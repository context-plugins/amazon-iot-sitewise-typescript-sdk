import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type GetCaptureDataResponse = {
  /** The binary video data. */
  data: string;
  startTime: TimeInNanos;
  endTime: TimeInNanos;
  /** The type of the returned data. @default "VIDEO-MP4" */
  dataType?: "VIDEO-MP4";
  /** The token used to retrieve the next chunk. Absent if no more data is available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCaptureDataResponseSchema: Schema<GetCaptureDataResponse> = s.object<GetCaptureDataResponse>(
  {
    data: s.string(),
    startTime: timeInNanosSchema,
    endTime: timeInNanosSchema,
    dataType: s.defaulted(s.literal("VIDEO-MP4"), "VIDEO-MP4"),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
