import { SkillBuilders } from "ask-sdk-core";

import { LaunchRequestHandler } from "./handlers/launchHandler";
import { NextBusIntentHandler } from "./handlers/nextBusHandler";
import { HelpIntentHandler } from "./handlers/helpHandler";
import { CancelAndStopIntentHandler } from "./handlers/stopHandler";
import { SessionEndedRequestHandler } from "./handlers/sessionEndedHandler";
import { IntentReflectorHandler } from "./handlers/reflectorHandler";
import { GlobalErrorHandler } from "./handlers/errorHandler";

export const handler = SkillBuilders.custom()
  .addRequestHandlers(
    LaunchRequestHandler,
    NextBusIntentHandler,
    HelpIntentHandler,
    CancelAndStopIntentHandler,
    SessionEndedRequestHandler,
    IntentReflectorHandler,
  )
  .addErrorHandlers(GlobalErrorHandler)
  .lambda();
