import Image from "next/image";
import { GalleryCarousel } from "./gallery-carousel";
import { MobileMenu } from "./mobile-menu";
import {
  galleryImages,
  promotions,
  reviews,
  siteContent,
  team,
  whatsappUrl,
} from "../src/data/site-content";

type IconName = string;

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </svg>
    );
  }

  if (name === "whatsapp") {
    return (
      <svg {...common}>
        <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" />
        <path d="M8.3 8.1c.2-.5.5-.5.8-.5h.3c.2 0 .4.1.5.4l.8 1.8c.1.3 0 .5-.1.7l-.6.8c-.2.2-.1.4 0 .6.6 1.1 1.5 1.9 2.6 2.5.2.1.4.2.6 0l.8-1c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .3-.2 1.5-1 2-.7.5-1.6.7-2.6.4-1.2-.3-2.8-1-4.4-2.4-1.4-1.2-2.3-2.8-2.6-4-.3-1 .1-1.9.6-2.5Z" />
      </svg>
    );
  }

  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M8 3v4M16 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </svg>
    );
  }

  if (name === "scan" || name === "diagnostic") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="14" rx="3" />
        <path d="M7 13h2l1.3-4 2.4 7 1.5-4H17M9 21h6" />
      </svg>
    );
  }

  if (name === "feather" || name === "exotic") {
    return (
      <svg {...common}>
        <path d="M20 4c-7-.7-12.3 2.3-13.4 7.8-.5 2.5.7 4.4 2.4 5.2 4.6 2.2 9.5-3.2 11-13Z" />
        <path d="M4 20c3.2-5 7.4-8.5 12.5-11M8 16c1.4.2 2.8.2 4.2-.2M12 12c-.2-1.2-.1-2.5.3-3.7" />
      </svg>
    );
  }

  if (name === "surgery") {
    return (
      <svg {...common}>
        <path d="M20.8 5.8c0 6-8.8 12.1-8.8 12.1S3.2 11.8 3.2 5.8A4.2 4.2 0 0 1 12 4a4.2 4.2 0 0 1 8.8 1.8Z" />
        <path d="M9 10h6M12 7v6" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg {...common}>
        <path d="m5 12 4.2 4.2L19 6.8" />
      </svg>
    );
  }

  if (name === "plus") {
    return (
      <svg {...common}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
  }

  if (name === "clock") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.2 2" />
      </svg>
    );
  }

  if (name === "stethoscope") {
    return (
      <svg {...common}>
        <path d="M6 4v5a4 4 0 0 0 8 0V4M4 4h4M12 4h4M10 16v1a3 3 0 0 0 6 0v-2" />
        <circle cx="18" cy="13" r="2" />
      </svg>
    );
  }

  if (name === "shield") {
    return (
      <svg {...common}>
        <path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  if (name === "home") {
    return (
      <svg {...common}>
        <path d="m3 11 9-7 9 7M5.5 10v10h13V10M10 20v-6h4v6" />
      </svg>
    );
  }

  if (name === "scissors") {
    return (
      <svg {...common}>
        <circle cx="6" cy="7" r="3" /><circle cx="6" cy="17" r="3" />
        <path d="m8.5 8.5 11 7.5M8.5 15.5 19.5 8" />
      </svg>
    );
  }

  if (name === "droplet" || name === "blood") {
    return (
      <svg {...common}>
        <path d="M12 3S6.5 9.5 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.5 12 3 12 3Z" />
      </svg>
    );
  }

  if (name === "medicine") {
    return (
      <svg {...common}>
        <path d="m8.2 5.2 10.6 10.6a3 3 0 0 1-4.2 4.2L4 9.4a3 3 0 0 1 4.2-4.2Z" />
        <path d="m9 14 5-5" />
      </svg>
    );
  }

  if (name === "bowl") {
    return (
      <svg {...common}>
        <path d="M4 11h16c0 5-3 8-8 8s-8-3-8-8Z" />
        <path d="M8 8c0-1 .8-2 2-2M14 8c0-1 .8-2 2-2" />
      </svg>
    );
  }

  if (name === "tooth") {
    return (
      <svg {...common}>
        <path d="M7 4c2 0 3 1 5 1s3-1 5-1c2.2 0 3 2.1 3 4.4 0 2.5-1.5 4.2-2.2 6.7-.8 2.9-1.5 5-3 5-1.8 0-1.2-5.5-2.8-5.5s-1 5.5-2.8 5.5c-1.5 0-2.2-2.1-3-5C5.5 12.6 4 10.9 4 8.4 4 6.1 4.8 4 7 4Z" />
      </svg>
    );
  }

  if (name === "bed") {
    return (
      <svg {...common}>
        <path d="M4 5v15M20 9v11M4 15h16M7 9h4a3 3 0 0 1 3 3v3H7V9Z" />
      </svg>
    );
  }

  if (name === "sparkle") {
    return (
      <svg {...common}>
        <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3ZM18 15l.7 2.3L21 18l-2.3.7L18 21l-.7-2.3L15 18l2.3-.7L18 15Z" />
      </svg>
    );
  }

  if (name === "medical") {
    return (
      <svg {...common}>
        <path d="M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5Z" />
        <path d="M12 7v10M7 12h10" />
      </svg>
    );
  }

  if (name === "ultrasound") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="14" height="12" rx="2" />
        <path d="M6 11c1.8-3.8 4.8-3.8 8 0M10 16v4M7 20h6M19 8v8c0 2 1 3 2 3" />
      </svg>
    );
  }

  if (name === "xray") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 8c1 0 1.5 1.2 2.2 2.2M16 16c-1 0-1.5-1.2-2.2-2.2M10 14c-1 1-2.3.9-3 .2s-.8-2 .2-3M14 10c1-1 2.3-.9 3-.2s.8 2-.2 3" />
      </svg>
    );
  }

  if (name === "lab") {
    return (
      <svg {...common}>
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
        <path d="M7.5 15h9M10 12h4" />
      </svg>
    );
  }

  if (name === "dog" || name === "cat") {
    return (
      <svg {...common}>
        <path d="M7 9 5 4l5 3h4l5-3-2 5v6c0 3-2 5-5 5s-5-2-5-5V9Z" />
        <path d="M9.5 13h.01M14.5 13h.01M10 16c1.2 1 2.8 1 4 0" />
      </svg>
    );
  }

  if (name === "rabbit") {
    return (
      <svg {...common}>
        <path d="M8 10C5 5 6 2 8 2c2.3 0 2.4 5.2 3 8M16 10c3-5 2-8 0-8-2.3 0-2.4 5.2-3 8" />
        <path d="M6 15a6 5 0 0 1 12 0c0 4-2.7 6-6 6s-6-2-6-6ZM9.5 14h.01M14.5 14h.01M11 17h2" />
      </svg>
    );
  }

  if (name === "rodent") {
    return (
      <svg {...common}>
        <circle cx="7" cy="8" r="3" /><circle cx="17" cy="8" r="3" />
        <path d="M6 14a6 6 0 0 1 12 0c0 4-2.7 7-6 7s-6-3-6-7ZM9.5 13h.01M14.5 13h.01M11 16h2" />
      </svg>
    );
  }

  if (name === "turtle") {
    return (
      <svg {...common}>
        <ellipse cx="11" cy="13" rx="7" ry="5" />
        <path d="M18 12h3l1 1-1 1h-3M7 9 5 6M7 17l-2 2M14 9l2-3M14 17l2 2M8 13h6M11 8v10" />
      </svg>
    );
  }

  if (name === "snake" || name === "reptile") {
    return (
      <svg {...common}>
        <path d="M4 7c5-4 10-2 10 2 0 5-8 2-8 7 0 4 6 5 10 2 2-1 3-3 2-5" />
        <path d="m18 13 3-1-1 3M4 7 2 6" />
      </svg>
    );
  }

  if (name === "bird") {
    return (
      <svg {...common}>
        <path d="M5 17c4 1 9-1 11-5 1-2 1-5-1-8-3 1-5 4-5 7-2-1-4-1-7 0 1 2 2 4 2 6Z" />
        <path d="m16 8 5 1-4 2M8 17l-1 4M12 16l1 4" />
      </svg>
    );
  }

  if (name === "tiktok") {
    return (
      <svg {...common}>
        <path d="M14 4v11.5a4.5 4.5 0 1 1-4.5-4.5M14 4c.5 2.6 2 4 5 4" />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg {...common}>
        <path d="M14 21v-8h3l1-4h-4V7.5C14 6.1 14.8 5 16.7 5H19V2h-3.1C12.2 2 10 4.2 10 7.6V9H7v4h3v8" />
      </svg>
    );
  }

  if (name === "map-pin") {
    return (
      <svg {...common}>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M20.8 5.8c0 6-8.8 12.1-8.8 12.1S3.2 11.8 3.2 5.8A4.2 4.2 0 0 1 12 4a4.2 4.2 0 0 1 8.8 1.8Z" />
    </svg>
  );
}

function WhatsAppButton({
  label = "Enviar WhatsApp",
  variant = "primary",
}: {
  label?: string;
  variant?: "primary" | "light";
}) {
  return (
    <a
      className={`button button-${variant}`}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} a Veterinaria Animal House (abre en una pestaña nueva)`}
    >
      <Icon name="whatsapp" size={20} />
      <span>{label}</span>
      <Icon name="arrow" size={18} />
    </a>
  );
}

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  "@id": `${siteContent.seo.siteUrl}#veterinaria`,
  name: siteContent.name,
  description: siteContent.description,
  url: siteContent.seo.siteUrl,
  telephone: siteContent.whatsapp.display,
  image: new URL(siteContent.assets.hero, siteContent.seo.siteUrl).toString(),
  address: siteContent.location.address
    ? {
        "@type": "PostalAddress",
        streetAddress: siteContent.location.address,
        addressLocality: siteContent.location.city,
        addressCountry: "MX",
      }
    : undefined,
  hasMap: siteContent.location.googleMapsUrl || undefined,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: {
    "@type": "City",
    name: "Apodaca",
  },
  sameAs: [
    siteContent.social.facebookUrl,
    siteContent.social.tiktokUrl,
  ].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#contenido">
        Ir al contenido
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="Animal House, inicio">
            {siteContent.assets.logo ? (
              <Image className="brand-logo" src={siteContent.assets.logo} alt="Logo de Veterinaria Animal House" width={48} height={48} unoptimized />
            ) : (
              <span className="brand-mark" aria-hidden="true"><span>AH</span><i>+</i></span>
            )}
            <span className="brand-copy"><strong>Animal House</strong><small>Veterinaria</small></span>
          </a>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {siteContent.navigation.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="header-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enviar WhatsApp a Veterinaria Animal House"
            >
              <Icon name="whatsapp" size={19} />
              <span>Enviar WhatsApp</span>
            </a>
            <MobileMenu items={siteContent.navigation} whatsappUrl={whatsappUrl} />
          </div>
        </div>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {siteContent.eyebrow}
              </div>
              <h1>
                Veterinaria 24 horas en Apodaca para <span>perros, gatos y animales exóticos</span>
              </h1>
              <p className="hero-lead hero-description">
                Atención veterinaria en Apodaca, Nuevo León. {siteContent.hero.subtitle} {siteContent.hero.supportingText}
              </p>
              <div className="hero-actions">
                <WhatsAppButton />
                <a className="text-link" href="#servicios">
                  Conocer servicios <Icon name="arrow" size={19} />
                </a>
              </div>
              <div className="hero-trust">
                <span className="trust-avatars" aria-hidden="true">
                  <i>Pe</i><i>Ga</i><i>Ex</i>
                </span>
                <p><strong>Perros, gatos y exóticos</strong><br />atendidos en un mismo lugar</p>
              </div>
            </div>

            <div className="hero-visual" aria-label="Atención veterinaria para diferentes tipos de mascotas en Apodaca">
              <div className="visual-card">
                <Image
                  className="hero-image"
                  src={siteContent.assets.hero}
                  alt="Médico veterinario de Animal House en Apodaca con iguanas"
                  fill
                  sizes="(max-width: 760px) calc(100vw - 28px), (max-width: 1100px) 42vw, 520px"
                  priority
                  unoptimized
                />
                <div className="experience-badge">
                  <strong>8</strong>
                  <span>años de<br />experiencia</span>
                </div>
                <div className="open-badge">
                  <span className="status-dot" />
                  Trabajamos las 24 horas
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quick-facts" aria-label="Datos destacados">
          <div className="container facts-grid">
            {siteContent.quickFacts.map((fact) => (
              <article className="fact" key={fact.value}>
                <span className="fact-icon"><Icon name={fact.icon as IconName} size={23} /></span>
                <div><strong>{fact.value}</strong><span>{fact.label}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section gallery-section" id="galeria">
          <div className="container">
            <div className="section-heading gallery-heading">
              <div>
                <p className="section-kicker">Conoce Animal House</p>
                <h2>Nuestra clínica veterinaria y nuestros pacientes</h2>
              </div>
              <p>Recorre algunos de nuestros espacios, equipo de diagnóstico y momentos de atención en la clínica.</p>
            </div>
            <GalleryCarousel images={galleryImages} />
          </div>
        </section>

        <section className="section services-section" id="servicios">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Servicios principales</p>
                <h2>Servicios veterinarios en Apodaca para cada etapa</h2>
              </div>
              <p>Consulta, cirugía, diagnóstico y atención preventiva con seguimiento cercano para mascotas en Apodaca.</p>
            </div>

            <div className="featured-services">
              {siteContent.featuredServices.map((service, index) => (
                <article className={`service-card service-card-${index + 1}`} key={service.title}>
                  <div className="service-topline">
                    <span className="service-icon"><Icon name={service.icon as IconName} size={30} /></span>
                    <span className="service-number">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${service.cta}: ${service.title}`}
                  >
                    {service.cta} <Icon name="arrow" size={18} />
                  </a>
                </article>
              ))}
            </div>

            <div className="additional-services">
              <div className="additional-intro">
                <p className="section-kicker">También contamos con</p>
                <h3>Todo lo esencial para su bienestar</h3>
                <p>Servicios médicos, preventivos, de estética y productos veterinarios en un solo lugar.</p>
                <WhatsAppButton label="Consultar un servicio" />
              </div>
              <div className="services-list">
                {siteContent.additionalServices.map((service) => (
                  <article className="mini-service" key={service.title}>
                    <span><Icon name={service.icon} size={22} /></span>
                    <h4>{service.title}</h4>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section pets-section">
          <div className="container pets-layout">
            <div className="section-heading compact-heading">
              <p className="section-kicker">Una clínica para todos</p>
              <h2>Atención veterinaria para animales exóticos en Apodaca</h2>
              <p>Además de perros y gatos, en Animal House atendemos aves, conejos, roedores, reptiles, tortugas, serpientes y otras especies. Consulta disponibilidad antes de acudir.</p>
              <WhatsAppButton label="Consultar disponibilidad" />
            </div>
            <div className="pet-grid" aria-label="Especies que atiende Animal House">
              {siteContent.pets.map((pet) => (
                <article className="pet-card" key={pet.name}>
                  <span><Icon name={pet.icon} size={28} /></span>
                  <h3>{pet.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section diagnostics-section" id="nosotros">
          <div className="container diagnostics-shell">
            <div className="diagnostics-copy">
              <p className="section-kicker light-kicker">Capacidad clínica</p>
              <h2>Rayos X, ultrasonido y laboratorio veterinario en Apodaca</h2>
              <p>Contamos con estudios de imagen y laboratorio para complementar la valoración veterinaria, además de espacios para hospitalización, estética y farmacia.</p>
              <div className="facility-tags" aria-label="Instalaciones y áreas disponibles">
                {siteContent.facilities.map((item) => (
                  <span key={item}><Icon name="check" size={15} />{item}</span>
                ))}
              </div>
            </div>
            <div className="diagnostic-grid">
              {siteContent.diagnostics.map((item) => (
                <article className="diagnostic-card" key={item.title}>
                  <span><Icon name={item.icon} size={25} /></span>
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {team.length > 0 && (
          <section className="section team-section">
            <div className="container">
              <div className="section-heading"><p className="section-kicker">Nuestro equipo</p><h2>Personas que cuidan con vocación</h2></div>
              <div className="team-grid">
                {team.map((member) => (
                  <article key={member.name}><h3>{member.name}</h3><p>{member.role}</p>{member.specialty && <span>{member.specialty}</span>}</article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section reasons-section">
          <div className="container reasons-layout">
            <div className="reasons-copy">
              <p className="section-kicker">¿Por qué Animal House en Apodaca?</p>
              <h2>Cercanía que se nota en cada visita</h2>
              <p>Un espacio pensado para acompañarte con claridad, atención profesional y seguimiento durante el cuidado de tu mascota.</p>
              <div className="reasons-list">
                {siteContent.reasons.map((reason) => (
                  <div key={reason}><span><Icon name="check" size={17} /></span>{reason}</div>
                ))}
              </div>
            </div>
            <aside className="care-card" aria-label="Compromiso de atención">
              <div className="care-symbol"><Icon name="heart" size={38} /></div>
              <p className="care-label">Nuestro compromiso</p>
              <h3>Atención cercana y seguimiento personalizado</h3>
              <p>Te orientamos para que conozcas las opciones disponibles para tu mascota, sin promesas irreales ni información confusa.</p>
              <div className="care-stats">
                <div><strong>8</strong><span>años de experiencia</span></div>
                <div><strong>24/7</strong><span>atención las 24 horas</span></div>
              </div>
            </aside>
          </div>
        </section>

        <section className="emergency-section" aria-labelledby="urgencias-title">
          <div className="container emergency-inner">
            <div className="emergency-icon"><Icon name="medical" size={30} /></div>
            <div className="emergency-copy">
              <p>Urgencias veterinarias en Apodaca</p>
              <h2 id="urgencias-title">{siteContent.emergency.title}</h2>
              <span>{siteContent.emergency.text}</span>
            </div>
            <div className="emergency-action">
              <WhatsAppButton label="Consultar disponibilidad" variant="light" />
              <small>{siteContent.emergency.note}</small>
            </div>
          </div>
        </section>

        {reviews.length > 0 && (
          <section className="section reviews-section" id="opiniones">
            <div className="container">
              <div className="section-heading reviews-heading">
                <div>
                  <p className="section-kicker">Opiniones en Google</p>
                  <h2>Experiencias de quienes ya nos visitaron</h2>
                </div>
                <a href={siteContent.location.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  Ver perfil en Google <Icon name="arrow" size={18} />
                </a>
              </div>
              <div className="reviews-grid">
                {reviews.slice(0, 6).map((review) => (
                  <article className="review-card" key={`${review.name}-${review.text}`}>
                    <div className="review-stars" aria-label={`${review.rating} de 5 estrellas`}>{"★".repeat(review.rating)}</div>
                    <p>“{review.text}”</p>
                    <div className="review-author">
                      <span aria-hidden="true">{review.name.split(" ").slice(0, 2).map((part) => part[0]).join("")}</span>
                      <div>
                        <strong>{review.name}</strong>
                        <small>{review.source}{review.date ? ` · ${review.date}` : ""}</small>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section faq-section" id="preguntas">
          <div className="container faq-layout">
            <div className="section-heading compact-heading">
              <p className="section-kicker">Preguntas frecuentes</p>
              <h2>Resolvemos tus dudas antes de visitar Animal House</h2>
              <p>Si no encuentras aquí lo que necesitas, escríbenos y con gusto te orientamos según disponibilidad.</p>
              <WhatsAppButton label="Hacer otra pregunta" />
            </div>
            <div className="faq-list">
              {siteContent.faq.map((item, index) => (
                <details key={item.question}>
                  <summary>
                    <span><small>{String(index + 1).padStart(2, "0")}</small>{item.question}</span>
                    <i><Icon name="plus" size={20} /></i>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contacto">
          <div className="container contact-layout">
            <div className="contact-heading">
              <p className="section-kicker">Horario y contacto</p>
              <h2>Horario y contacto de Veterinaria Animal House</h2>
              <p>Estamos abiertos las 24 horas. Antes de acudir, escríbenos por WhatsApp, especialmente si se trata de una urgencia o de un animal exótico.</p>
            </div>
            <div className="hours-card">
              <div className="card-title"><span><Icon name="clock" size={23} /></span><h3>Horario de atención</h3></div>
              <div className="hours-list">
                {siteContent.hours.map((item) => (
                  <div key={item.days}><strong>{item.days}</strong><span>{item.time}</span></div>
                ))}
              </div>
              <p>Atendemos las 24 horas, todos los días. En urgencias, escríbenos por WhatsApp para orientarte y confirmar disponibilidad.</p>
            </div>
            <div className="contact-card">
              <div className="card-title"><span><Icon name="whatsapp" size={23} /></span><h3>Contacto directo</h3></div>
              <p>Escríbenos para solicitar información, agendar o confirmar disponibilidad.</p>
              <a className="contact-number" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{siteContent.whatsapp.display}</a>
              <WhatsAppButton />
              <div className="social-links-row">
                <a className="social-link" href={siteContent.social.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${siteContent.social.tiktokHandle} en TikTok`}>
                  <Icon name="tiktok" size={20} /><span>TikTok</span><Icon name="arrow" size={17} />
                </a>
                <a className="social-link" href={siteContent.social.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Ver Veterinaria Animal House en Facebook">
                  <Icon name="facebook" size={20} /><span>Facebook</span><Icon name="arrow" size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {siteContent.location.address && (
          <section className="section location-section" aria-labelledby="ubicacion-title">
            <div className="container location-layout">
              <div className="location-card">
                <span className="location-icon"><Icon name="map-pin" size={28} /></span>
                <p className="section-kicker">Nuestra ubicación</p>
                <h2 id="ubicacion-title">Veterinaria Animal House en {siteContent.location.city}</h2>
                <p>{siteContent.location.address}</p>
                <a className="button button-primary" href={siteContent.location.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="map-pin" size={19} /> Abrir en Google Maps <Icon name="arrow" size={18} />
                </a>
              </div>
              <div className="map-frame">
                <iframe
                  src={siteContent.location.mapEmbedUrl}
                  title={`Mapa de Veterinaria Animal House en ${siteContent.location.city}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )}

        {promotions.length > 0 && (
          <section className="section promotions-section">
            <div className="container">
              {promotions.map((promotion) => (
                <article key={promotion.title}><h2>{promotion.title}</h2><p>{promotion.description}</p></article>
              ))}
            </div>
          </section>
        )}

        <section className="final-cta">
          <div className="cta-shape cta-shape-one" aria-hidden="true" />
          <div className="cta-shape cta-shape-two" aria-hidden="true" />
          <div className="container final-cta-inner">
            <p>Tu mascota merece atención cercana</p>
            <h2>¿Buscas atención veterinaria en Apodaca?</h2>
            <span>Consulta servicios, disponibilidad y atención para perros, gatos y especies exóticas directamente por WhatsApp.</span>
            <WhatsAppButton variant="light" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand brand-light" href="#inicio" aria-label="Animal House, volver al inicio">
              {siteContent.assets.logo ? (
                <Image className="brand-logo" src={siteContent.assets.logo} alt="Logo de Veterinaria Animal House" width={48} height={48} unoptimized />
              ) : (
                <span className="brand-mark"><span>AH</span><i>+</i></span>
              )}
              <span className="brand-copy"><strong>Animal House</strong><small>Veterinaria</small></span>
            </a>
            <p>{siteContent.description}</p>
          </div>
          <div className="footer-links"><h2>Navegación</h2>{siteContent.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
          <div className="footer-links"><h2>Contacto</h2><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{siteContent.whatsapp.display}</a><a href={siteContent.social.tiktokUrl} target="_blank" rel="noopener noreferrer">TikTok {siteContent.social.tiktokHandle}</a><a href={siteContent.social.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a><a href={siteContent.location.googleMapsUrl} target="_blank" rel="noopener noreferrer">{siteContent.location.city}</a><span>Atención las 24 horas</span></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Veterinaria Animal House.</span><span>Atención veterinaria en Apodaca, Nuevo León.</span></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Enviar WhatsApp a Veterinaria Animal House">
        <Icon name="whatsapp" size={25} /><span>WhatsApp</span>
      </a>
    </>
  );
}
