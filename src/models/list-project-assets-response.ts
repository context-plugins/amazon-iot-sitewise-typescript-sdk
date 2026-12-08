import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListProjectAssetsResponse = {
  /** A list that contains the IDs of each asset associated with the project. */
  assetIds: string[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectAssetsResponseSchema: Schema<ListProjectAssetsResponse> =
  s.object<ListProjectAssetsResponse>(
    {
      assetIds: s.array(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
