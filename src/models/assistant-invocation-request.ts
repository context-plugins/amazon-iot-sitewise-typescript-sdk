import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssistantInvocationRequest = {
  /**
   * The ID assigned to a conversation. IoT SiteWise automatically generates a unique ID for you,
   * and this parameter is never required. However, if you prefer to have your own ID, you must
   * specify it here in UUID format. If you specify your own ID, it must be globally unique.
   */
  conversationId?: string;
  /** A text message sent to the SiteWise Assistant by the user. */
  message: string;
  /**
   * Specifies if to turn trace on or not. It is used to track the SiteWise Assistant's reasoning,
   * and data access process.
   */
  enableTrace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assistantInvocationRequestSchema: Schema<AssistantInvocationRequest> =
  s.object<AssistantInvocationRequest>(
    {
      conversationId: s.optional(s.string()),
      message: s.string(),
      enableTrace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
