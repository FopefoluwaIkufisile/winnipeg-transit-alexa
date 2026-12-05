const Alexa = require("ask-sdk-core");

const { LaunchRequestHandler } = require("./src/handlers/launchHandler");
const { NextBusIntentHandler } = require("./src/handlers/nextBusHandler");
const { HelpIntentHandler } = require("./src/handlers/helpHandler");
const { CancelAndStopIntentHandler } = require("./src/handlers/stopHandler");
const { IntentReflectorHandler } = require("./src/handlers/reflectorHandler");
const { ErrorHandler } = require("./src/handlers/errorHandler");
const { SessionEndedRequestHandler } = require("./src/handlers/sessionEndedHandler");

exports.handler = Alexa.SkillBuilders.custom()
  .addRequestHandlers(
    LaunchRequestHandler,
    NextBusIntentHandler,
    HelpIntentHandler,
    CancelAndStopIntentHandler,
    SessionEndedRequestHandler,
    IntentReflectorHandler,
  )
  .addErrorHandlers(ErrorHandler)
  .lambda();
