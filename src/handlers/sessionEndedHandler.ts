import type { RequestHandler } from "ask-sdk-core";

export const SessionEndedRequestHandler: RequestHandler = {
  canHandle(handlerInput) {
    return handlerInput.requestEnvelope.request.type === "SessionEndedRequest";
  },

  handle(handlerInput) {
    const request = handlerInput.requestEnvelope.request;

    if (request.type === "SessionEndedRequest") {
      console.log(`Session ended: ${request.reason}`);

      if (request.error) {
        console.error("Error type:", request.error.type);
        console.error("Error message:", request.error.message);
      }
    }

    return handlerInput.responseBuilder.getResponse();
  },
};
