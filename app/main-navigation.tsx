"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["#perfil", "Perfil"],
  ["#experiencia", "Experiencia"],
  ["#ia", "IA"],
  ["#proyectos", "Proyectos"],
  ["#stack", "Tecnologías"],
  ["#contacto", "Contacto"],
];

export default function MainNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 861px)");
    function onResize(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false);
    }
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  return (
    <>
      <button ref={toggleRef} type="button" className="nav-toggle"
        aria-expanded={isOpen} aria-controls="main-navigation"
        onClick={() => setIsOpen(open => !open)}>
        <span aria-hidden="true" className="nav-toggle-icon">{isOpen ? "×" : "☰"}</span>
        Menú
      </button>
      <nav id="main-navigation" className={isOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setIsOpen(false)}>{label}</a>
        ))}
      </nav>
    </>
  );
}
