"use client";

import { useState } from "react";

type NavItem = { label: string; href: string };

export function MobileMenu({
  items,
  whatsappUrl,
}: {
  items: readonly NavItem[];
  whatsappUrl: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mobile-nav">
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>
      {open && (
        <div className="mobile-menu" id="mobile-navigation">
          <nav aria-label="Navegación móvil">
            {items.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="button button-primary mobile-menu-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enviar WhatsApp a Veterinaria Animal House"
            onClick={() => setOpen(false)}
          >
            Enviar WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}

