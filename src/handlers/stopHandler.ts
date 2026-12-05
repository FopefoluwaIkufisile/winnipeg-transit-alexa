import { getRequestType, getIntentName } from "ask-sdk-core";
import type { RequestHandler } from "ask-sdk-core";

export const CancelAndStopIntentHandler: RequestHandler = {
  canHandle(handlerInput) {
    return (
      getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      ["AMAZON.CancelIntent", "AMAZON.StopIntent"].includes(
        getIntentName(handlerInput.requestEnvelope),
      )
    );
  },

  handle(handlerInput) {
    return handlerInput.responseBuilder.speak("Goodbye.").getResponse();
  },
};
