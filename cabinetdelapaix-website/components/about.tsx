"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "15+", label: "Annees d'experience" },
  { value: "5000+", label: "Patients satisfaits" },
  { value: "3", label: "Salles de soins" },
  { value: "100%", label: "Equipement numerique" },
];

export function About() {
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
    <section
      id="cabinet"
      ref={ref}
      className="overflow-hidden bg-primary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Image Grid */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-12 opacity-0"
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/consultation.jpeg"
                    alt="Salle de consultation avec fauteuil dentaire et vue sur jardin"
                    className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/laboratory.jpeg"
                    alt="Laboratoire dentaire numerique avec equipement de pointe"
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/scanner.jpeg"
                    alt="Scanner panoramique 3D pour radiologie avancee"
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="/images/treatment-room.jpeg"
                    alt="Salle de soins equipee de technologie dentaire moderne"
                    className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-12 opacity-0"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(30,45%,65%)]">
              Le Cabinet
            </span>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl text-balance">
              Un cabinet a la pointe de la technologie
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
              Le Cabinet de la Paix est equipe des dernieres technologies en
              matiere de soins dentaires. Notre scanner 3D, notre laboratoire
              integre et nos salles de soins modernes nous permettent de vous
              offrir des traitements precis et confortables.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80">
              Situe au coeur de Bruxelles, notre cabinet vous accueille dans un
              environnement elegant et apaisant, concu pour votre confort.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`transition-all duration-500 ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: `${500 + i * 100}ms` }}
                >
                  <div className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-primary-foreground/60">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
