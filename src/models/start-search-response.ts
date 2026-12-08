import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStartSearchResponseSchema,
  type StatusStartSearchResponse,
} from "./status-start-search-response.js";

export type StartSearchResponse = {
  /** The unique identifier assigned to the newly started search. */
  searchId: string;
  /** The name of the workspace the search runs against. */
  workspaceName: string;
  /** The initial status of the search. A newly started search is QUEUED. */
  status: StatusStartSearchResponse;
  /** The group identifier associated with the search, if one was supplied on the request. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSearchResponseSchema: Schema<StartSearchResponse> = s.object<StartSearchResponse>(
  {
    searchId: s.string(),
    workspaceName: s.string(),
    status: statusStartSearchResponseSchema,
    groupId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
