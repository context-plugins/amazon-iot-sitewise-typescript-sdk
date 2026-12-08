import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchTypeSchema, type SearchType } from "./search-type.js";
import {
  statusAwsIoTSiteWiseSearchesApiSchema,
  type StatusAwsIoTSiteWiseSearchesApi,
} from "./status-aws-io-tsite-wise-searches-api.js";

export type DescribeSearchResponse = {
  /** The unique identifier of the search. */
  searchId: string;
  /** The name of the workspace the search runs against. */
  workspaceName: string;
  /** The current status of the search. */
  status: StatusAwsIoTSiteWiseSearchesApi;
  /** The natural-language query that was submitted for the search. */
  queryStatement: string;
  /** The search strategy used for the search. */
  searchType: SearchType;
  /** A human-readable explanation of the current status. Populated when the search has FAILED. */
  statusReason?: string;
  /** The time at which the search was started. */
  startedAt?: string;
  /** The group identifier associated with the search, if one was supplied on the request. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSearchResponseSchema: Schema<DescribeSearchResponse> = s.object<DescribeSearchResponse>(
  {
    searchId: s.string(),
    workspaceName: s.string(),
    status: statusAwsIoTSiteWiseSearchesApiSchema,
    queryStatement: s.string(),
    searchType: searchTypeSchema,
    statusReason: s.optional(s.string()),
    startedAt: s.optional(s.string()),
    groupId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
