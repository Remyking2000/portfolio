import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 10);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
      menuButton.current?.focus();
    }
  };

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed inset-x-0 top-0 z-40 py-2 transition-colors duration-300 md:py-3",
        isScrolled && "bg-background/90 shadow-sm backdrop-blur-md",
        isMenuOpen && "max-md:bg-background/30 max-md:shadow-none max-md:backdrop-blur-none"
      )}
      onKeyDown={handleKeyDown}
    >
      <div className="container flex items-center justify-between gap-2 max-sm:px-4">
        <a href="#hero" className="text-left text-lg font-bold text-primary sm:text-xl" onClick={() => setIsMenuOpen(false)}>
          <span className="text-glow text-foreground">Remy’s</span> Portfolio
        </a>

        <div className="flex shrink-0 items-center gap-1 md:gap-6">
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {navItems.map(({ name, href }) => (
              <a key={href} href={href} className="text-foreground/80 transition-colors hover:text-primary">
                {name}
              </a>
            ))}
          </div>
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-primary/10 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X aria-hidden="true" size={23} /> : <Menu aria-hidden="true" size={23} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.75rem)] overflow-y-auto border-b border-border/50 bg-background/30 shadow-md backdrop-blur-sm md:hidden"
      >
        <ul className="container space-y-1 py-3 text-left max-sm:px-4">
          {navItems.map(({ name, href }) => (
            <li key={href}>
              <a
                href={href}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors hover:bg-primary/10 hover:text-primary focus-visible:bg-primary/10"
                onClick={() => setIsMenuOpen(false)}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
