import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseStreamSchema, type ResponseStream } from "./response-stream.js";

export type InvokeAssistantResponse = {
  /** Exactly one member is set. */
  body: ResponseStream;
  /**
   * The ID of the conversation, in UUID format. This ID uniquely identifies the conversation within
   * IoT SiteWise.
   */
  conversationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeAssistantResponseSchema: Schema<InvokeAssistantResponse> =
  s.object<InvokeAssistantResponse>(
    {
      body: responseStreamSchema,
      conversationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
