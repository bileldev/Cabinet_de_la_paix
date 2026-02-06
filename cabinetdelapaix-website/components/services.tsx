"use client";

import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Soins Conservateurs",
    description:
      "Traitement des caries, detartrages et soins preventifs pour maintenir la sante de vos dents naturelles.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 4c-4 0-7 3-7 7 0 3 2 5 3 7l-1 10h10l-1-10c1-2 3-4 3-7 0-4-3-7-7-7z" />
        <path d="M12 18h8" />
      </svg>
    ),
  },
  {
    title: "Implantologie",
    description:
      "Pose d'implants dentaires de derniere generation pour remplacer les dents manquantes de maniere durable.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <rect x="12" y="4" width="8" height="8" rx="2" />
        <path d="M14 12v4h4v-4" />
        <path d="M13 16l-1 12h8l-1-12" />
      </svg>
    ),
  },
  {
    title: "Orthodontie",
    description:
      "Alignement dentaire avec des solutions modernes et discretes pour un sourire harmonieux.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 16c0-6 5-10 12-10s12 4 12 10" />
        <rect x="8" y="13" width="4" height="4" rx="1" />
        <rect x="14" y="13" width="4" height="4" rx="1" />
        <rect x="20" y="13" width="4" height="4" rx="1" />
        <path d="M10 17h12" />
      </svg>
    ),
  },
  {
    title: "Esthetique Dentaire",
    description:
      "Facettes, blanchiment et restaurations esthetiques pour un sourire eclatant et naturel.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 4l3 8h8l-6.5 5 2.5 8L16 20l-7 5 2.5-8L5 12h8l3-8z" />
      </svg>
    ),
  },
  {
    title: "Radiologie 3D",
    description:
      "Imagerie numerique panoramique et CBCT pour des diagnostics precis et des traitements optimaux.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <rect x="6" y="4" width="20" height="16" rx="2" />
        <circle cx="16" cy="12" r="4" />
        <path d="M12 24h8" />
        <path d="M16 20v4" />
      </svg>
    ),
  },
  {
    title: "Protheses Dentaires",
    description:
      "Couronnes, bridges et protheses sur-mesure fabriques dans notre laboratoire integre.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 12c0-5 4-8 10-8s10 3 10 8" />
        <path d="M6 12c0 5 4 8 10 8s10-3 10-8" />
        <path d="M11 8v12M16 6v14M21 8v12" />
      </svg>
    ),
  },
];

export function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={ref} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Nos Expertises
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            Des soins complets pour toute la famille
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Notre equipe met a votre disposition un large eventail de soins
            dentaires avec des equipements de derniere generation.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-primary/20 hover:shadow-lg ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
