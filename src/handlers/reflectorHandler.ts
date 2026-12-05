import { getRequestType, getIntentName } from "ask-sdk-core";
import type { RequestHandler } from "ask-sdk-core";

export const IntentReflectorHandler: RequestHandler = {
  canHandle(handlerInput) {
    return getRequestType(handlerInput.requestEnvelope) === "IntentRequest";
  },

  handle(handlerInput) {
    const intentName = getIntentName(handlerInput.requestEnvelope);

    return handlerInput.responseBuilder
      .speak(`You triggered ${intentName}`)
      .getResponse();
  },
};
