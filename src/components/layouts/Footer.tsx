import Link from "next/link";
import User from "@/data/user.json";

const LINKS = [
  ["Work", "/work"], ["About", "/about"], ["Skills", "/skills"],
  ["Journey", "/journey"], ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="footer-brand" aria-label={`${User.name}, home`}>ZA <span>{User.name}</span></Link>
        <nav aria-label="Footer navigation" className="footer-links">
          {LINKS.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <p>© {new Date().getFullYear()} {User.name} · {User.location}</p>
      </div>
    </footer>
  );
}
