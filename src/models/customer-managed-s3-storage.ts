import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerManagedS3Storage = {
  /**
   * The ARN of the Amazon S3 object. For more information about how to find the ARN for an Amazon
   * S3 object, see Amazon S3 resources in the Amazon Simple Storage Service User Guide.
   */
  s3ResourceArn: string;
  /**
   * The ARN of the Identity and Access Management role that allows IoT SiteWise to send data to
   * Amazon S3.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerManagedS3StorageSchema: Schema<CustomerManagedS3Storage> =
  s.object<CustomerManagedS3Storage>(
    {
      s3ResourceArn: s.string(),
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
