import Icon from "../ui/Icon";
import User from "@/data/user.json";

const FOOTER_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#030608] dark:bg-[#030608] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 pb-8 border-b border-white/5">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            aria-label="Scroll to top"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center font-bold text-xs text-white font-display tracking-tight shadow-lg shadow-violet-600/20 group-hover:shadow-violet-600/35 transition-shadow duration-300 select-none">
              ZA
            </div>
            <span className="text-sm font-semibold text-[#94A3B8]">
              {User.name}
            </span>
          </a>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#475569] hover:text-[#94A3B8] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center justify-center w-9 h-9 rounded-lg border border-white/8 text-[#475569] hover:text-[#818CF8] hover:border-indigo-500/30 transition-all duration-200 self-start sm:self-auto flex-shrink-0"
          >
            <Icon icon="lucide:arrow-up" className="w-4 h-4" />
          </a>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#334155]">
          <p>
            &copy; {new Date().getFullYear()} {User.name}. Built with Next.js.
          </p>
          <p className="hidden sm:block">{User.title} — {User.location}</p>
        </div>
      </div>
    </footer>
  );
}
