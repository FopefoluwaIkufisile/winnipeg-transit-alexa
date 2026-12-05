const https = require("https");
const { timeUntil } = require("../utils/timeUtils");

const API_KEY = process.env.WINNIPEG_TRANSIT_API_KEY;

/*
Fetch bus schedule
*/
function getBusTimes(stopNumber) {
  return new Promise((resolve) => {
    if (!stopNumber) {
      resolve("Please provide a bus stop number.");
      return;
    }

    const url = `https://api.winnipegtransit.com/v4/stops/${stopNumber}/schedule.json?max-results-per-route=2&api-key=${API_KEY}`;

    https
      .get(url, (res) => {
        let data = "";

        res.on("data", (chunk) => (data += chunk));

        res.on("end", () => {
          try {
            const json = JSON.parse(data);

            const routeSchedules = json["stop-schedule"]["route-schedules"];

            if (!routeSchedules || routeSchedules.length === 0) {
              resolve("I couldn't find any upcoming buses for that stop.");
              return;
            }

            /*
                    Collect all upcoming buses
                    */

            let buses = [];

            routeSchedules.forEach((route) => {
              const routeNumber = route.route.number;

              const scheduledStops = route["scheduled-stops"];

              if (!scheduledStops) return;

              scheduledStops.forEach((stop) => {
                const arrival =
                  stop.times.arrival.estimated || stop.times.arrival.scheduled;

                buses.push({
                  route: routeNumber,
                  destination: stop.variant.name,
                  arrival: arrival,
                });
              });
            });

            if (buses.length === 0) {
              resolve("There are no buses scheduled right now.");
              return;
            }

            /*
                    Sort buses by arrival time
                    */

            buses.sort((a, b) => {
              return new Date(a.arrival) - new Date(b.arrival);
            });

            /*
                    Take the next two buses
                    */

            const nextBus = buses[0];
            const secondBus = buses[1];

            const firstArrival = timeUntil(nextBus.arrival);

            let speech = `The next bus is route ${nextBus.route} to ${nextBus.destination}, arriving ${firstArrival}.`;

            if (secondBus) {
              const secondArrival = timeUntil(secondBus.arrival);

              speech += ` After that, route ${secondBus.route} to ${secondBus.destination} arrives ${secondArrival}.`;
            }

            resolve(speech);
          } catch (error) {
            console.log(error);

            resolve("Sorry, I had trouble reading the bus schedule.");
          }
        });
      })
      .on("error", () => {
        resolve("I'm having trouble contacting the Winnipeg Transit service.");
      });
  });
}


module.exports = { getBusTimes };
