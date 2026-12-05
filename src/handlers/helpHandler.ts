import { getRequestType, getIntentName } from "ask-sdk-core";
import type { RequestHandler } from "ask-sdk-core";

export const HelpIntentHandler: RequestHandler = {
  canHandle(handlerInput) {
    return (
      getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      getIntentName(handlerInput.requestEnvelope) === "AMAZON.HelpIntent"
    );
  },

  handle(handlerInput) {
    const speech =
      "You can say, when is the next bus at stop six zero one zero five.";

    return handlerInput.responseBuilder
      .speak(speech)
      .reprompt(speech)
      .getResponse();
  },
};
