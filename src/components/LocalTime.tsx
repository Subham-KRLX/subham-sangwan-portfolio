"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(timer);
}

/** The current time in India, rendered only in the browser so the static page never shows a stale time. */
export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, () => formatter.format(new Date()), () => "");
  if (!time) return null;
  return <span>{time} IST</span>;
}
