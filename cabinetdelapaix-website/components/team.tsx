"use client";

import { useEffect, useRef, useState } from "react";

export function Team() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="equipe" ref={ref} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Text */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-12 opacity-0"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Notre Equipe
            </span>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              Dr. Malek Rekik
            </h2>
            <p className="mt-2 text-lg font-medium text-accent">
              Chirurgien-Dentiste
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Le Dr. Malek Rekik est un chirurgien-dentiste passionne par son
              metier, fonde sur l{"'"}excellence clinique et le bien-etre de ses
              patients. Proprietaire du Cabinet de la Paix et de la Polyclinic
              Clinic, il a su creer des espaces de soins modernes ou la
              technologie de pointe se met au service du patient.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Son approche allie expertise technique et ecoute attentive pour
              des traitements personnalises et des resultats durables. Chaque
              patient beneficie d{"'"}un plan de traitement sur mesure, elabore
              avec soin et transparence.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Implantologie",
                "Esthetique Dentaire",
                "Chirurgie Orale",
                "Protheses",
                "Radiologie 3D",
              ].map((specialty) => (
                <span
                  key={specialty}
                  className="rounded-full border border-border bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>

          {/* Photo */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-12 opacity-0"
            }`}
          >
            <div className="relative">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src="/images/malek1.jpeg"
                  alt="Dr. Malek Rekik - Chirurgien-Dentiste au Cabinet de la Paix"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              {/* Decorative card */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-card p-6 shadow-xl border border-border">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-6 w-6"
                    >
                      <path d="M12 2C8 2 6 5 6 8c0 2 1 3.5 2 4.5L7 22l5-3 5 3-1-9.5c1-1 2-2.5 2-4.5 0-3-2-6-6-6z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      Proprietaire
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Cabinet de la Paix & Polyclinic
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
