const Alexa = require("ask-sdk-core");

/*
Launch
*/
const LaunchRequestHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "LaunchRequest"
    );
  },

  handle(handlerInput) {
    const speech =
      "Welcome to Winnipeg Bus. Ask me when the next bus arrives at a stop.";

    return handlerInput.responseBuilder
      .speak(speech)
      .reprompt("What stop would you like to check?")
      .getResponse();
  },
};

module.exports = { LaunchRequestHandler };