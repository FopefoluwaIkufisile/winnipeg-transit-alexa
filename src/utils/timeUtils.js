const { DateTime } = require("luxon");

function timeUntil(time) {
  const target = DateTime.fromISO(time, {
    zone: "UTC-5",
  });

  const now = DateTime.now();
  const diffSeconds = Math.floor(target.diff(now, "seconds").seconds);
  const diffMinutes = Math.floor(diffSeconds / 60);

  if (diffMinutes > 0) {
    if (diffMinutes === 1) return "in 1 minute";

    return `in ${diffMinutes} minutes`;
  }

  if (diffSeconds > 0) {
    return `in ${diffSeconds} seconds`;
  }

  return "now";
}

module.exports = { timeUntil };