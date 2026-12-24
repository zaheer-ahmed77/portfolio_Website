import { PROFILE } from "@/data/content";
import PkClock from "./PkClock";
import { ArrowUpIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap-wide footer-inner">
        <p className="footer-name">
          ZAHEER<span className="wordmark-dot">.</span>AHMED<sup>®</sup>
        </p>
        <div className="footer-meta">
          <span>{PROFILE.location}</span>
          <span aria-hidden="true">/</span>
          <PkClock />
          <span aria-hidden="true">/</span>
          <span>{PROFILE.title}</span>
        </div>
        <div className="footer-row">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <a href="#home" className="to-top" aria-label="Back to top">
            Top <ArrowUpIcon size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
