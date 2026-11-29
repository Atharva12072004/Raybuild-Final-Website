"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { divisions, siteConfig } from "@/config/site";

type Division = "solar" | "construction";
type GroupSection = "home" | "about" | "divisions" | "contact";

function hashToSection(hash: string): GroupSection {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "about" || clean === "divisions" || clean === "contact") {
    return clean;
  }
  return "home";
}

export default function Header({ active }: { active?: Division }) {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<GroupSection>("home");
  const manualLockUntilRef = useRef<number>(0);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const activeDivision: "group" | Division =
    active ??
    (pathname.startsWith("/solar")
      ? "solar"
      : pathname.startsWith("/construction")
        ? "construction"
        : "group");

  const division = activeDivision !== "group" ? divisions[activeDivision] : null;
  const baseHref = division?.href ?? "/";
  const brandName =
    activeDivision === "solar"
      ? "Raybuild Solar"
      : activeDivision === "construction"
        ? "Raybuild Construction"
        : "Raybuild Group";

  const phone = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  const navItems = division
    ? [
        { label: "Home", href: baseHref, section: "home" as GroupSection },
        { label: "About", href: `${baseHref}/about`, section: "about" as GroupSection },
        { label: "Services", href: `${baseHref}/services`, section: "divisions" as GroupSection },
        { label: "Projects", href: `${baseHref}/projects`, section: "divisions" as GroupSection },
        { label: "Contact", href: `${baseHref}/contact`, section: "contact" as GroupSection },
      ]
    : [
        { label: "Home", href: "/", section: "home" as GroupSection },
        { label: "About", href: "#about", section: "about" as GroupSection },
        { label: "Our Divisions", href: "#divisions", section: "divisions" as GroupSection },
        { label: "Contact", href: "#contact", section: "contact" as GroupSection },
      ];

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 8);

      // Scroll-spy for Raybuild Group homepage sections
      if (division || pathname !== "/") return;
      if (Date.now() < manualLockUntilRef.current) return;

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const offset = y + 140;
      const contactEl = document.getElementById("contact");
      const divisionsEl = document.getElementById("divisions");
      const aboutEl = document.getElementById("about");

      if (contactEl && offset >= contactEl.offsetTop) {
        setActiveSection("contact");
      } else if (divisionsEl && offset >= divisionsEl.offsetTop) {
        setActiveSection("divisions");
      } else if (aboutEl && offset >= aboutEl.offsetTop) {
        setActiveSection("about");
      } else {
        setActiveSection("home");
      }
    };

    const handleHashChange = () => {
      if (!division && pathname === "/") {
        setActiveSection(hashToSection(window.location.hash));
      }
    };

    if (!division && pathname === "/" && window.location.hash) {
      setActiveSection(hashToSection(window.location.hash));
    } else {
      updateScrollState();
    }

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [division, pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleGroupNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    section: GroupSection
  ) => {
    setOpen(false);
    if (division || pathname !== "/") return;

    manualLockUntilRef.current = Date.now() + 700;
    setActiveSection(section);

    if (href === "/") {
      event.preventDefault();
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }

    if (href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        event.preventDefault();
        window.history.replaceState(null, "", href);
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    }
  };

  const isCurrent = (href: string, section: GroupSection) => {
    if (!division) {
      return pathname === "/" && activeSection === section;
    }
    return href === baseHref
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  const brandAccent =
    activeDivision === "solar"
      ? "text-amber-700"
      : activeDivision === "construction"
        ? "text-[#1E3A5F]"
        : "text-slate-950";

  const accentUnderline =
    activeDivision === "solar"
      ? "bg-amber-500"
      : activeDivision === "construction"
        ? "bg-sky-600"
        : "bg-slate-900";

  const activeLinkText =
    activeDivision === "solar"
      ? "text-amber-700"
      : activeDivision === "construction"
        ? "text-sky-700"
        : "text-slate-950";

  const callButtonClasses =
    activeDivision === "solar"
      ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm hover:shadow-md hover:shadow-amber-500/25"
      : activeDivision === "construction"
        ? "bg-gradient-to-r from-[#1E3A5F] to-sky-600 text-white shadow-sm hover:shadow-md hover:shadow-sky-600/25"
        : "bg-slate-950 text-white shadow-sm hover:bg-slate-800 hover:shadow-md";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-slate-200/90 bg-white/95 shadow-[0_6px_24px_rgba(15,23,42,0.06)] backdrop-blur-md"
          : "border-slate-200/70 bg-white/92 backdrop-blur-md"
      }`}
      data-division={activeDivision}
    >
      <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: R Logo + Active Division Name ONLY */}
        <Link
          href={baseHref}
          onClick={(event) => handleGroupNavClick(event, "/", "home")}
          className="group flex min-w-0 items-center gap-3 shrink-0"
          aria-label={`${brandName} Home`}
        >
          <Image
            src="/logo/raybuild-r-logo.svg"
            alt="Raybuild R Logo"
            width={38}
            height={38}
            priority
            referrerPolicy="no-referrer"
            className="h-[38px] w-[38px] shrink-0 rounded-xl transition-transform duration-200 group-hover:scale-105"
          />
          <span
            className={`font-display text-base font-extrabold tracking-tight whitespace-nowrap sm:text-lg ${brandAccent}`}
          >
            {brandName}
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const current = isCurrent(item.href, item.section);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => handleGroupNavClick(event, item.href, item.section)}
                aria-current={current ? "page" : undefined}
                className={`relative py-2 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  current ? activeLinkText : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {item.label}
                {current && (
                  <motion.span
                    layoutId={`nav-underline-${activeDivision}`}
                    className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full ${accentUnderline}`}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={phone}
            className={`hidden md:inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-display font-bold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${callButtonClasses}`}
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-xl md:hidden"
          >
            <div className="grid gap-1">
              {navItems.map((item) => {
                const current = isCurrent(item.href, item.section);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(event) => handleGroupNavClick(event, item.href, item.section)}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold transition-colors ${
                      current
                        ? "bg-slate-100 text-slate-950"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <a
              href={phone}
              onClick={() => setOpen(false)}
              className={`mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-display font-bold ${callButtonClasses}`}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
