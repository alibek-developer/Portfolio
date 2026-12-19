"use client";

import { useEffect, useState } from "react";

/** Live Uzbekistan time (UTC+5). Renders a placeholder until mounted to avoid a hydration mismatch. */
export function LocalTime({ label }: { label: string }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Tashkent" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="tabular-nums">
      <span className="opacity-60">{label} </span>
      {time} <span className="opacity-60">UTC+5</span>
    </span>
  );
}
