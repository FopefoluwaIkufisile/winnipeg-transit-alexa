import { timeUntil } from "../utils/timeUtils";
import type { Bus, TransitScheduleResponse } from "../types/transit";

const API_KEY = process.env.WINNIPEG_TRANSIT_API_KEY;

export async function getBusTimes(stopNumber: string): Promise<string> {
  if (!stopNumber) {
    return "Please provide a bus stop number.";
  }

  const url = `https://api.winnipegtransit.com/v4/stops/${stopNumber}/schedule.json?max-results-per-route=2&api-key=${API_KEY}`;

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      throw new Error(`Transit API returned HTTP ${response.status}`);
    }

    const json: TransitScheduleResponse = await response.json();

    const routeSchedules = json["stop-schedule"]["route-schedules"];

    if (!routeSchedules || routeSchedules.length === 0) {
      return "I couldn't find any upcoming buses for that stop.";
    }

    const buses: Bus[] = [];

    for (const route of routeSchedules) {
      const scheduledStops = route["scheduled-stops"];

      if (!scheduledStops) continue;

      for (const stop of scheduledStops) {
        const arrival =
          stop.times.arrival.estimated || stop.times.arrival.scheduled;

        buses.push({
          route: route.route.number,
          destination: stop.variant.name,
          arrival,
        });
      }
    }

    if (buses.length === 0) {
      return "There are no buses scheduled right now.";
    }

    buses.sort(
      (a, b) => new Date(a.arrival).getTime() - new Date(b.arrival).getTime(),
    );

    const nextBus = buses[0];
    const secondBus = buses[1];

    let speech = `The next bus is route ${nextBus.route} to ${nextBus.destination}, arriving ${timeUntil(nextBus.arrival)}.`;

    if (secondBus) {
      speech += ` After that, route ${secondBus.route} to ${secondBus.destination} arrives ${timeUntil(secondBus.arrival)}.`;
    }

    return speech;
  } catch (error) {
    console.error("Transit service error:", error);

    return "Sorry, I'm having trouble retrieving the bus schedule.";
  }
}
