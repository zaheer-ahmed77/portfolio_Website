"use client";

import { useEffect, useState } from "react";

/** Live Pakistan time (Asia/Karachi) — decorative mono readout in nav & footer.
 *  aria-hidden: a per-second clock is noise for screen readers, and the
 *  location is already stated in text around it. */
export default function PkClock({ withLabel = true }: { withLabel?: boolean }) {
  const [now, setNow] = useState<string>("--:--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false, timeZone: "Asia/Karachi",
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="pk-clock" aria-hidden="true" title="Current time in Hyderabad, Pakistan">
      {withLabel && <span className="pk-clock-label">HYD&nbsp;PK&nbsp;·&nbsp;</span>}
      <span className="pk-clock-time" suppressHydrationWarning>{now}</span>
    </span>
  );
}
