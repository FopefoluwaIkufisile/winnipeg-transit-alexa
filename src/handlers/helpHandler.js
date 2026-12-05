const Alexa = require("ask-sdk-core");

/*
Help
*/
const HelpIntentHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      Alexa.getIntentName(handlerInput.requestEnvelope) === "AMAZON.HelpIntent"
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

module.exports = { HelpIntentHandler };