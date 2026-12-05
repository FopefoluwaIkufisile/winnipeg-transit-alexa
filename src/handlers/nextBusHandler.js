const Alexa = require("ask-sdk-core");
const { getBusTimes } = require("../services/transitService");
const { escapeSSML } = require("../utils/speechUtils");

/*
NextBus Intent
*/
const NextBusIntentHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      Alexa.getIntentName(handlerInput.requestEnvelope) === "NextBusIntent"
    );
  },

  async handle(handlerInput) {
    const stopSlot = Alexa.getSlot(handlerInput.requestEnvelope, "stop");

    const stop = stopSlot ? stopSlot.value : null;

    if (!stop) {
      return handlerInput.responseBuilder
        .speak("Please tell me the bus stop number.")
        .reprompt("What bus stop would you like to check?")
        .getResponse();
    }

    const numericStop = stop.replace(/\D/g, "");

    const speech = await getBusTimes(numericStop);

    console.log("Generated speech:", speech);

    return handlerInput.responseBuilder
      .speak(escapeSSML(speech))
      .reprompt("You can ask for another bus stop.")
      .getResponse();
  },
};

module.exports = { NextBusIntentHandler };
