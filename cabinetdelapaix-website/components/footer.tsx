import { Phone, Mail, MapPin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10">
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
              <div>
                <span className="font-serif text-lg font-bold">
                  Cabinet de la Paix
                </span>
                <div className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/60">
                  Centre Dentaire
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Votre cabinet dentaire de confiance a Bruxelles, alliant
              technologie de pointe et soins personnalises.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Navigation
            </h3>
            <nav className="mt-4 flex flex-col gap-2">
              {[
                { label: "Accueil", href: "#accueil" },
                { label: "Services", href: "#services" },
                { label: "Le Cabinet", href: "#cabinet" },
                { label: "Notre Equipe", href: "#equipe" },
                { label: "Galerie", href: "#galerie" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Services
            </h3>
            <nav className="mt-4 flex flex-col gap-2">
              {[
                "Soins Conservateurs",
                "Implantologie",
                "Orthodontie",
                "Esthetique Dentaire",
                "Radiologie 3D",
                "Protheses Dentaires",
              ].map((service) => (
                <span
                  key={service}
                  className="text-sm text-primary-foreground/70"
                >
                  {service}
                </span>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Contact
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="tel:022424745"
                className="flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                <Phone className="h-4 w-4" />
                02 242 47 45
              </a>
              <a
                href="mailto:info@cabinetdelapaix.be"
                className="flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                <Mail className="h-4 w-4" />
                info@cabinetdelapaix.be
              </a>
              <div className="flex items-start gap-2 text-sm text-primary-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  13 Place De La Paix
                  <br />
                  1140 Bruxelles, Belgique
                </span>
              </div>
              <a
                href="https://www.instagram.com/cabinetdelapaix?igsh=b3FsZ2d2cDhuaDRp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                <Instagram className="h-4 w-4" />
                @cabinetdelapaix
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
          <p className="text-xs text-primary-foreground/50">
            &copy; {new Date().getFullYear()} Cabinet de la Paix. Tous droits
            reserves.
          </p>
          <p className="text-xs text-primary-foreground/50">
            Lundi &ndash; Vendredi : 09h30 &ndash; 18h00
          </p>
        </div>
      </div>
    </footer>
  );
}
