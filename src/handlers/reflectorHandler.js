const Alexa = require("ask-sdk-core");

/*
Reflector
*/
const IntentReflectorHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest"
    );
  },

  handle(handlerInput) {
    const intentName = Alexa.getIntentName(handlerInput.requestEnvelope);

    return handlerInput.responseBuilder
      .speak(`You triggered ${intentName}`)
      .getResponse();
  },
};

module.exports = { IntentReflectorHandler };