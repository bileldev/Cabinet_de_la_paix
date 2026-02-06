"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, Mail, Clock, MapPin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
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
    <section id="contact" ref={ref} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            Prenez rendez-vous
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Notre equipe est a votre disposition pour repondre a vos questions
            et planifier votre visite.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-12 opacity-0"
            }`}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Telephone
                  </h3>
                  <a
                    href="tel:022424745"
                    className="mt-1 block text-lg font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    02 242 47 45
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Email
                  </h3>
                  <a
                    href="mailto:info@cabinetdelapaix.be"
                    className="mt-1 block text-lg font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    info@cabinetdelapaix.be
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Horaires
                  </h3>
                  <p className="mt-1 text-lg font-medium text-foreground">
                    Lundi &ndash; Vendredi
                  </p>
                  <p className="text-muted-foreground">09h30 &ndash; 18h00</p>
                </div>
              </div>

              <div className="flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Adresse
                  </h3>
                  <p className="mt-1 text-lg font-medium text-foreground">
                    13 Place De La Paix
                  </p>
                  <p className="text-muted-foreground">
                    1140 Bruxelles, Belgique
                  </p>
                </div>
              </div>

              <a
                href="https://www.instagram.com/cabinetdelapaix?igsh=b3FsZ2d2cDhuaDRp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    Instagram
                  </h3>
                  <p className="mt-1 text-lg font-medium text-primary">
                    @cabinetdelapaix
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Map */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-12 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2517.8!2d4.3825!3d50.8679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c3c3b7e3f1234%3A0x1234567890abcdef!2sPlace%20de%20la%20Paix%2C%201140%20Evere!5e0!3m2!1sfr!2sbe!4v1700000000000!5m2!1sfr!2sbe"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation du Cabinet de la Paix sur Google Maps"
                className="h-full min-h-[450px] w-full"
              />
            </div>
            <div className="mt-6 text-center">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary px-10 text-primary-foreground hover:bg-primary/90"
              >
                <a
                  href="https://www.google.com/maps/dir//Place+de+la+Paix+13,+1140+Evere"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  Obtenir l{"'"}itineraire
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
