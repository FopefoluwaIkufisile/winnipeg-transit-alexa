const Alexa = require("ask-sdk-core");

const SessionEndedRequestHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) ===
      "SessionEndedRequest"
    );
  },

  handle(handlerInput) {
    const request = handlerInput.requestEnvelope.request;

    console.log(`Session ended: ${request.reason}`);

    if (request.error) {
      console.error("Error type:", request.error.type);
      console.error("Error message:", request.error.message);
    }

    return handlerInput.responseBuilder.getResponse();
  },
};

module.exports = { SessionEndedRequestHandler };
