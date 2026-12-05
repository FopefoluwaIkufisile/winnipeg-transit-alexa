import type { ErrorHandler } from "ask-sdk-core";

export const GlobalErrorHandler: ErrorHandler = {
  canHandle() {
    return true;
  },

  handle(handlerInput, error) {
    console.error(
      "Failed request type:",
      handlerInput.requestEnvelope.request.type,
    );

    console.error(error);

    return handlerInput.responseBuilder
      .speak("Sorry, something went wrong.")
      .getResponse();
  },
};
