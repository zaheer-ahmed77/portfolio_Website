import User from "@/data/user.json";

const LINKS = [
  ["Work", "#projects"], ["About", "#about"], ["Skills", "#skills"],
  ["Journey", "#achievements"], ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a href="#home" className="footer-brand" aria-label={`${User.name}, back to top`}>ZA <span>{User.name}</span></a>
        <nav aria-label="Footer navigation" className="footer-links">
          {LINKS.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <p>© {new Date().getFullYear()} {User.name} · {User.location}</p>
      </div>
    </footer>
  );
}
