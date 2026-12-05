import { getRequestType, getIntentName, getSlot } from "ask-sdk-core";
import type { RequestHandler } from "ask-sdk-core";

import { getBusTimes } from "../services/transitService";
import { escapeSSML } from "../utils/speechUtils";

export const NextBusIntentHandler: RequestHandler = {
  canHandle(handlerInput) {
    return (
      getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      getIntentName(handlerInput.requestEnvelope) === "NextBusIntent"
    );
  },

  async handle(handlerInput) {
    const stop = getSlot(handlerInput.requestEnvelope, "stop")?.value;

    if (!stop) {
      return handlerInput.responseBuilder
        .speak("Please tell me the bus stop number.")
        .reprompt("What bus stop would you like to check?")
        .getResponse();
    }

    const numericStop = stop.replace(/\D/g, "");
    const speech = await getBusTimes(numericStop);

    return handlerInput.responseBuilder
      .speak(escapeSSML(speech))
      .reprompt("You can ask for another bus stop.")
      .getResponse();
  },
};
