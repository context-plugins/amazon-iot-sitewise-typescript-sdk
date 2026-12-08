import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetHierarchySchema, type AssetHierarchy } from "./asset-hierarchy.js";
import { assetStatusSchema, type AssetStatus } from "./asset-status.js";

export type AssociatedAssetsSummary = {
  /** The ID of the asset, in UUID format. */
  id: string;
  /**
   * The external ID of the asset. For more information, see Using external IDs in the IoT SiteWise
   * User Guide.
   */
  externalId?: string;
  /**
   * The ARN of the asset, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}
   */
  arn: string;
  /** The name of the asset. */
  name: string;
  /** The ID of the asset model used to create the asset. */
  assetModelId: string;
  /** The date the asset was created, in Unix epoch time. */
  creationDate: Date;
  /** The date the asset was last updated, in Unix epoch time. */
  lastUpdateDate: Date;
  status: AssetStatus;
  /**
   * A list of asset hierarchies that each contain a hierarchyId. A hierarchy specifies allowed
   * parent/child asset relationships.
   */
  hierarchies: AssetHierarchy[];
  /** A description for the asset. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associatedAssetsSummarySchema: Schema<AssociatedAssetsSummary> =
  s.object<AssociatedAssetsSummary>(
    {
      id: s.string(),
      externalId: s.optional(s.string()),
      arn: s.string(),
      name: s.string(),
      assetModelId: s.string(),
      creationDate: s.dateTime(),
      lastUpdateDate: s.dateTime(),
      status: assetStatusSchema,
      hierarchies: s.array(s.lazy(() => assetHierarchySchema)),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
