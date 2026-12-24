import { MARQUEE_ITEMS } from "@/data/content";
import { AsteriskIcon } from "./Icons";

export default function Marquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <AsteriskIcon size={15} className="marquee-star" />
          </span>
        ))}
      </div>
    </div>
  );
}
