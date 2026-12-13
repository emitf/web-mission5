// The top bar: logo, section links, dark mode toggle and the main button.
//
// Mobile first: on small screens only the logo, the theme toggle and a
// menu button are shown, and the links open in a panel underneath.
// From md (768px) up, the links sit in the bar and the menu button hides.
import { useEffect, useState } from "react";
import Button from "./Button.jsx";
import Icon from "./Icon.jsx";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
];

// Shared look for the round icon buttons (44px: a comfortable touch target)
const iconButton =
  "inline-flex size-11 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:text-ink-300 dark:hover:bg-ink-800 dark:hover:text-white dark:focus-visible:outline-brand-400";

function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === "dark";

  // While the menu is open: close it with Escape, and also when the
  // screen gets wide enough (md, 768px) to show the normal links.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const wide = window.matchMedia("(min-width: 48rem)");
    const onResize = () => {
      if (wide.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/70">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 md:px-8">
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 dark:focus-visible:outline-brand-400"
        >
          <img src="/favicon.svg" alt="" className="size-9" />
          <span className="font-display text-lg font-bold tracking-tight">Clear Count</span>
        </a>

        {/* Links: only from md up */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm text-ink-600 transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 dark:text-ink-300 dark:hover:text-brand-300 dark:focus-visible:outline-brand-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleTheme}
            className={iconButton}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            <Icon name={isDark ? "sun" : "moon"} />
          </button>

          {/* Main button: only from md up (on mobile it's inside the menu) */}
          <div className="ml-2 hidden md:block">
            <Button href="#get-started" size="md">
              Get Clear Count
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${iconButton} md:hidden`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Mobile menu panel: stacked links + the main button */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-ink-100 px-5 pt-2 pb-5 md:hidden dark:border-ink-800"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-tile px-3 py-3 font-medium text-ink-700 hover:bg-ink-50 focus-visible:outline-2 focus-visible:outline-brand-600 dark:text-ink-200 dark:hover:bg-ink-900 dark:focus-visible:outline-brand-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#get-started" onClick={() => setMenuOpen(false)} className="mt-3 w-full">
            Get Clear Count
          </Button>
        </nav>
      )}
    </header>
  );
}

export default Header;
