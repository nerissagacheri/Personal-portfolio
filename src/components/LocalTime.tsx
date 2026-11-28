"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/content/profile";

const format = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timeZone }).format(new Date());

const subscribe = (change: () => void) => {
  const timer = setInterval(change, 20_000);
  return () => clearInterval(timer);
};

export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, format, () => "··:··");
  return <>{time} in Nairobi (EAT)</>;
}
