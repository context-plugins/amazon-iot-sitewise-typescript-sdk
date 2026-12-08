import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Alarms = {
  /**
   * The ARN of the IAM role that allows the alarm to perform actions and access Amazon Web Services
   * resources and services, such as IoT Events.
   */
  alarmRoleArn: string;
  /**
   * The ARN of the Lambda function that manages alarm notifications. For more information, see
   * Managing alarm notifications in the IoT Events Developer Guide.
   */
  notificationLambdaArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmsSchema: Schema<Alarms> = s.object<Alarms>(
  {
    alarmRoleArn: s.string(),
    notificationLambdaArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
