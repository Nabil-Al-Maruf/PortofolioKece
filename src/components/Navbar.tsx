import * as React from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { COPY } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  href: string;
  label: string;
}

export function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const copy = COPY[language];

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string>("works");
  const menuButtonRef = React.useRef<HTMLButtonElement | null>(null);

  const navItems: NavItem[] = React.useMemo(
    () => [
      { id: "works", href: "#works", label: copy.nav.links.work },
      { id: "anatomy", href: "#anatomy", label: copy.nav.links.anatomy },
      {
        id: "capabilities",
        href: "#capabilities",
        label: copy.nav.links.capabilities,
      },
      { id: "beyond", href: "#beyond", label: copy.nav.links.beyond },
    ],
    [copy.nav.links]
  );

  React.useEffect(() => {
    const sectionIds = ["works", "anatomy", "capabilities", "beyond"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-[#FAF9F6]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-[44px] items-center gap-0.5 rounded-md px-1 font-sans text-lg font-semibold tracking-tight text-foreground transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>Nabil</span>
          <span className="font-serif text-xl font-normal" aria-hidden="true">
            °
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border bg-secondary/70 p-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-card text-foreground shadow-[0_1px_3px_rgba(20,20,19,0.08)]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={copy.nav.languageToggleAria}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card/85 px-3 font-mono text-xs tracking-wide text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={cn(
                language === "en"
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground"
              )}
            >
              EN
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span
              className={cn(
                language === "id"
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground"
              )}
            >
              ID
            </span>
          </button>

          <Button
            asChild
            className="h-9 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground shadow-none hover:bg-primary/90"
          >
            <a href="#contact">
              <span>{copy.nav.cta}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={copy.nav.languageToggleAria}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-full border border-border bg-card px-3 font-mono text-xs text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              className={
                language === "en" ? "font-semibold" : "text-muted-foreground"
              }
            >
              EN
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span
              className={
                language === "id" ? "font-semibold" : "text-muted-foreground"
              }
            >
              ID
            </span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-[#FAF9F6] px-4 pt-3 pb-5 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-card text-foreground ring-1 ring-border"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className="font-mono text-[11px] text-muted-foreground"
                    aria-hidden="true"
                  >
                    {item.href}
                  </span>
                </a>
              );
            })}

            <div className="mt-2 border-t border-border pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{copy.nav.cta}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
