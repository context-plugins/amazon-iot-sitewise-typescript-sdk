import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identitySchema, type Identity } from "./identity.js";
import { permissionSchema, type Permission } from "./permission.js";
import { resourceSchema, type Resource } from "./resource.js";

export type AccessPolicySummary = {
  /** The ID of the access policy. */
  id: string;
  identity: Identity;
  resource: Resource;
  /**
   * The permissions for the access policy. Note that a project ADMINISTRATOR is also known as a
   * project owner.
   */
  permission: Permission;
  /** The date the access policy was created, in Unix epoch time. */
  creationDate?: Date;
  /** The date the access policy was last updated, in Unix epoch time. */
  lastUpdateDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPolicySummarySchema: Schema<AccessPolicySummary> = s.object<AccessPolicySummary>(
  {
    id: s.string(),
    identity: identitySchema,
    resource: resourceSchema,
    permission: permissionSchema,
    creationDate: s.optional(s.dateTime()),
    lastUpdateDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
