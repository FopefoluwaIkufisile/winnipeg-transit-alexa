import { getRequestType } from "ask-sdk-core";
import type { RequestHandler } from "ask-sdk-core";

export const LaunchRequestHandler: RequestHandler = {
  canHandle(handlerInput) {
    return getRequestType(handlerInput.requestEnvelope) === "LaunchRequest";
  },

  handle(handlerInput) {
    return handlerInput.responseBuilder
      .speak("Welcome to Winnipeg Transit. Ask me when the next bus arrives at a stop.")
      .reprompt("What stop would you like to check?")
      .getResponse();
  },
};