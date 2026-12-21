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
    <footer className="bg-[#f5f5f7] border-t border-black/[0.07]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 pb-8 border-b border-black/[0.07]">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            aria-label="Scroll to top"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#4f46e5] flex items-center justify-center font-bold text-[11px] text-white tracking-tight shadow-[0_4px_12px_-2px_rgba(109,40,217,0.4)] group-hover:shadow-[0_6px_16px_-2px_rgba(109,40,217,0.55)] transition-shadow duration-300 select-none">
              ZA
            </span>
            <span className="text-sm font-semibold text-[#1d1d1f] tracking-tight">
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
                    className="text-sm text-[#5f5f63] hover:text-[#1d1d1f] transition-colors duration-200 cursor-pointer"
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
            className="flex items-center justify-center w-11 h-11 rounded-full border border-black/[0.08] bg-white text-[#5f5f63] hover:text-[#6d28d9] hover:border-[#6d28d9]/30 shadow-sm transition-all duration-200 self-start sm:self-auto cursor-pointer"
          >
            <Icon icon="lucide:arrow-up" className="w-4 h-4" />
          </a>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#86868b]">
          <p>
            &copy; {new Date().getFullYear()} {User.name}. Built with Next.js.
          </p>
          <p className="hidden sm:block">
            {User.title} — {User.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
