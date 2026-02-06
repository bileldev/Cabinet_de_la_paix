"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/reception.jpeg"
          alt="Accueil du Cabinet de la Paix - reception moderne avec sol en marbre"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[hsl(220,60%,28%)]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220,60%,15%)]/40 via-transparent to-[hsl(220,60%,15%)]/60" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="max-w-3xl">
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <span className="mb-6 inline-block rounded-full border border-[hsl(0,0%,100%)]/20 bg-[hsl(0,0%,100%)]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[hsl(0,0%,100%)]/90 backdrop-blur-sm">
              Centre Dentaire Moderne
            </span>
          </div>

          <h1
            className={`font-serif text-5xl font-bold leading-tight tracking-tight text-[hsl(0,0%,100%)] transition-all duration-1000 delay-400 md:text-6xl lg:text-7xl ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <span className="text-balance">
              Votre sourire,{" "}
              <span className="italic">notre passion</span>
            </span>
          </h1>

          <p
            className={`mt-6 max-w-xl text-lg leading-relaxed text-[hsl(0,0%,100%)]/80 transition-all duration-1000 delay-600 md:text-xl ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            Au Cabinet de la Paix, nous allions technologie de pointe et
            approche humaine pour des soins dentaires d{"'"}exception au coeur
            de Bruxelles.
          </p>

          <div
            className={`mt-10 flex flex-col gap-4 sm:flex-row transition-all duration-1000 delay-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[hsl(0,0%,100%)] px-8 text-[hsl(220,60%,28%)] hover:bg-[hsl(0,0%,100%)]/90 text-base font-semibold"
            >
              <a href="#contact">Prendre Rendez-vous</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-[hsl(0,0%,100%)]/30 bg-transparent px-8 text-[hsl(0,0%,100%)] hover:bg-[hsl(0,0%,100%)]/10 hover:text-[hsl(0,0%,100%)] text-base"
            >
              <a href="#services">Nos Services</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <a
          href="#services"
          className="flex flex-col items-center gap-2 text-[hsl(0,0%,100%)]/60 transition-colors hover:text-[hsl(0,0%,100%)]/90"
          aria-label="Faire defiler vers les services"
        >
          <span className="text-xs font-medium uppercase tracking-[0.15em]">
            Decouvrir
          </span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
