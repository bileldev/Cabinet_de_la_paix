"use client";

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  {
    src: "/images/reception.jpeg",
    alt: "Accueil et reception du cabinet avec sol en marbre et comptoir en bois",
    label: "Accueil",
  },
  {
    src: "/images/consultation.jpeg",
    alt: "Salle de consultation avec fauteuil dentaire bleu et vue sur jardin",
    label: "Salle de Consultation",
  },
  {
    src: "/images/treatment-room-2.jpeg",
    alt: "Salle de soins avec equipement dentaire moderne",
    label: "Salle de Soins",
  },
  {
    src: "/images/treatment-room.jpeg",
    alt: "Deuxieme salle de traitement avec equipement de pointe",
    label: "Traitement",
  },
  {
    src: "/images/scanner.jpeg",
    alt: "Scanner panoramique 3D CBCT",
    label: "Radiologie 3D",
  },
  {
    src: "/images/laboratory.jpeg",
    alt: "Laboratoire dentaire integre avec equipement numerique",
    label: "Laboratoire",
  },
  {
    src: "/images/hallway.jpeg",
    alt: "Couloir moderne avec parois en verre et sol en marbre",
    label: "Interieurs",
  },
  {
    src: "/images/lounge.jpeg",
    alt: "Espace detente avec grandes fenetres et mobilier confortable",
    label: "Espace Detente",
  },
];

export function Gallery() {
  const [isVisible, setIsVisible] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % galleryImages.length : null,
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + galleryImages.length) % galleryImages.length
            : null,
        );
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  return (
    <>
      <section id="galerie" ref={ref} className="bg-secondary py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div
            className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Visite Virtuelle
            </span>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              Decouvrez notre cabinet
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Un espace moderne et accueillant, concu pour votre confort et
              equipe des dernieres technologies.
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightboxIndex(i)}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-primary ${
                  i === 0 || i === 3 ? "sm:col-span-2 lg:col-span-2" : ""
                } ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${200 + i * 80}ms` }}
                aria-label={`Voir ${img.label} en plein ecran`}
              >
                <img
                  src={img.src || "/placeholder.svg"}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    i === 0 || i === 3 ? "h-64 lg:h-72" : "h-56 lg:h-64"
                  }`}
                />
                <div className="absolute inset-0 bg-foreground/0 transition-all duration-500 group-hover:bg-foreground/40" />
                <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-500 group-hover:translate-y-0">
                  <span className="rounded-full bg-card/90 px-3 py-1 text-sm font-medium text-primary">
                    {img.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/95 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Galerie photo plein ecran"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 rounded-full bg-card/10 p-3 text-card transition-colors hover:bg-card/20"
            aria-label="Fermer la galerie"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + galleryImages.length) %
                  galleryImages.length,
              );
            }}
            className="absolute left-4 rounded-full bg-card/10 p-3 text-card transition-colors hover:bg-card/20 md:left-8"
            aria-label="Image precedente"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex + 1) % galleryImages.length,
              );
            }}
            className="absolute right-4 rounded-full bg-card/10 p-3 text-card transition-colors hover:bg-card/20 md:right-8"
            aria-label="Image suivante"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <img
            src={galleryImages[lightboxIndex].src || "/placeholder.svg"}
            alt={galleryImages[lightboxIndex].alt}
            className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <span className="rounded-full bg-card/10 px-4 py-2 text-sm text-card backdrop-blur-sm">
              {galleryImages[lightboxIndex].label} &mdash;{" "}
              {lightboxIndex + 1} / {galleryImages.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
