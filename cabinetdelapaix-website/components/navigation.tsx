"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#services", label: "Services" },
  { href: "#cabinet", label: "Le Cabinet" },
  { href: "#equipe", label: "Notre Equipe" },
  { href: "#galerie", label: "Galerie" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#accueil" className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-500 ${
              isScrolled
                ? "bg-primary text-primary-foreground"
                : "bg-primary/90 text-primary-foreground"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5"
            >
              <path d="M12 2C8 2 6 5 6 8c0 2 1 3.5 2 4.5L7 22l5-3 5 3-1-9.5c1-1 2-2.5 2-4.5 0-3-2-6-6-6z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span
              className={`font-serif text-lg font-bold leading-tight tracking-tight transition-colors duration-500 ${
                isScrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              Cabinet de la Paix
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 ${
                isScrolled
                  ? "text-muted-foreground"
                  : "text-primary-foreground/70"
              }`}
            >
              Centre Dentaire
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                isScrolled
                  ? "text-foreground/70 hover:bg-secondary hover:text-foreground"
                  : "text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:022424745"
            className={`flex items-center gap-2 text-sm font-medium transition-colors duration-500 ${
              isScrolled
                ? "text-foreground"
                : "text-primary-foreground"
            }`}
          >
            <Phone className="h-4 w-4" />
            02 242 47 45
          </a>
          <Button
            asChild
            className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90"
          >
            <a href="#contact">Prendre RDV</a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`rounded-full p-2 transition-colors lg:hidden ${
            isScrolled
              ? "text-foreground hover:bg-secondary"
              : "text-primary-foreground hover:bg-primary-foreground/10"
          }`}
          aria-label="Toggle navigation menu"
        >
          {isMobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          isMobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border bg-card/95 backdrop-blur-md px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            <a
              href="tel:022424745"
              className="flex items-center gap-2 px-4 text-sm font-medium text-foreground"
            >
              <Phone className="h-4 w-4" />
              02 242 47 45
            </a>
            <Button
              asChild
              className="rounded-full bg-primary text-primary-foreground"
            >
              <a href="#contact">Prendre RDV</a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
