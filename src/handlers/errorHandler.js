const Alexa = require("ask-sdk-core");

/*
Error handler
*/
const ErrorHandler = {
  canHandle() {
    return true;
  },

  handle(handlerInput, error) {
    console.log(
      "Failed request type:",
      handlerInput.requestEnvelope.request.type,
    );
    console.log(error);

    return handlerInput.responseBuilder
      .speak("Sorry, something went wrong.")
      .getResponse();
  },
};

module.exports = { ErrorHandler };
