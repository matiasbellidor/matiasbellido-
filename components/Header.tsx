"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Languages, Sun, Moon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
/* El mismo archivo que usa el favicon de la pestaña */
import logo from "@/app/icon.png";

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const { isModalOpen } = useModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isDark, setIsDark] = useState(true);
  // Flag para ignorar scroll spy mientras hacemos scroll programático (al click)
  const ignoreScrollSpy = useRef(false);

  // ORDEN CORRECTO (igual que app/page.tsx): Inicio → Servicios → Proyectos → Experiencia → Habilidades → Contacto
  // NOTA: el id "bio" es el id real de la sección de Habilidades en el DOM
  // (components/Bio.tsx usa <Section id="bio">), aunque el label sea "Habilidades/Skills".
  const navItems = [
    { href: "#home", label: t.nav.home, id: "home" },
    { href: "#servicios", label: t.nav.services, id: "servicios" },
    { href: "#projects", label: t.nav.projects, id: "projects" },
    { href: "#experience", label: t.nav.experience, id: "experience" },
    { href: "#bio", label: t.nav.skills, id: "bio" },
    { href: "#contact", label: t.nav.contact, id: "contact" },
  ];

  // Theme toggle
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved !== "light";
    setIsDark(dark);
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Scroll spy: la sección activa es la que tiene el centro más cerca del
  // centro de la pantalla. Las posiciones se miden una vez y de nuevo solo
  // cuando algo cambia de tamaño (ResizeObserver), no en cada cuadro del
  // scroll (cada medición forzaba un layout).
  useEffect(() => {
    let ticking = false;
    let centers: { id: string; center: number }[] = [];
    let documentHeight = 0;
    const measure = () => {
      const scrollY = window.scrollY;
      documentHeight = document.documentElement.scrollHeight;
      centers = navItems.flatMap((item) => {
        const element = document.getElementById(item.id);
        if (!element) return [];
        const rect = element.getBoundingClientRect();
        return [{ id: item.id, center: scrollY + rect.top + rect.height / 2 }];
      });
    };

    const handleScroll = () => {
      ticking = false;
      if (ignoreScrollSpy.current) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const viewportCenter = scrollY + viewportHeight / 2;

      // Si estamos cerca del tope absoluto, siempre Home
      if (scrollY < 100) {
        setActiveSection("home");
        return;
      }

      // Si estamos cerca del fondo absoluto, siempre Contact
      if (scrollY + viewportHeight >= documentHeight - 50) {
        setActiveSection("contact");
        return;
      }

      let bestSection = "home";
      let smallestDistance = Infinity;
      for (const { id, center } of centers) {
        const distance = Math.abs(center - viewportCenter);
        if (distance < smallestDistance) {
          smallestDistance = distance;
          bestSection = id;
        }
      }
      setActiveSection(bestSection);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(handleScroll);
    };
    const remeasure = () => {
      measure();
      onScroll();
    };

    // Las secciones de abajo cargan aparte (next/dynamic): cambian el alto de la página
    const resize = new ResizeObserver(remeasure);
    resize.observe(document.body);
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    measure();
    handleScroll(); // run once on mount
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", remeasure);
      resize.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cuando hacés click en un nav link, fijamos la sección activa inmediatamente
  // y deshabilitamos el scroll spy por un momento para evitar flicker
  const handleNavClick = (id: string) => {
    setActiveSection(id);
    ignoreScrollSpy.current = true;
    setTimeout(() => { ignoreScrollSpy.current = false; }, 800);
    /* Las secciones de abajo cargan aparte y cambian el alto de la página mientras
       dura el scroll suave: se llegaba pasado (Contacto quedaba 200 px más abajo).
       Al terminar el scroll se mide de nuevo y se corrige una vez, SOLO si la persona
       no tocó nada: cualquier rueda, toque, tecla o arrastre cancela la corrección
       (si no, al bajar a mirar el pie la página volvía sola hacia arriba). */
    let cancelled = false;
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    const stop = () => {
      cancelled = true;
      events.forEach((e) => window.removeEventListener(e, stop));
    };
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    let lastY = -1;
    const settle = (tries: number) => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (!el || tries === 0) return stop();
      if (Math.abs(window.scrollY - lastY) > 1) {
        lastY = window.scrollY; // todavía se está moviendo: esperar
        return void setTimeout(() => settle(tries - 1), 400);
      }
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      const delta = el.getBoundingClientRect().top - margin;
      if (Math.abs(delta) > 6) window.scrollBy({ top: delta, behavior: "smooth" });
      stop();
    };
    setTimeout(() => settle(14), 700);
  };

  const handleLangToggle = () => setLang(lang === "es" ? "en" : "es");

  return (
    <AnimatePresence>
      {!isModalOpen && (
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ duration: 0.3 }}
          className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-4 md:px-8"
        >
          <div className="max-w-7xl mx-auto">
            {/* Grid de 3 columnas (no flex justify-between): el logo (32px) pesa mucho
                menos que los controles de la derecha (idioma + tema, ~114px), así que
                con justify-between el nav del medio quedaba corrido a la izquierda, más
                cerca del logo que del borde derecho. Con columnas 1fr/auto/1fr las dos
                columnas de los costados reparten el espacio sobrante en partes iguales
                y el nav queda centrado en la píldora entera, sin importar cuánto pese
                cada lado.
                col-start-{1,2,3} fijo en cada hijo: en mobile el <nav> del medio es
                display:none, y sin esto el acomodo automático de la grilla (que solo
                sabe seguir el orden del documento, no las columnas pensadas para cada
                uno) corría los controles de la derecha a la columna del medio en vez de
                la 3.ª, dejando un hueco vacío en el borde derecho de la píldora. */}
            <div className="glass-nav rounded-full px-3 sm:px-4 md:px-6 py-2.5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              {/* Logo */}
              <Link href="#home" onClick={() => handleNavClick("home")} aria-label="Bellido Matías" className="col-start-1 shrink-0 flex items-center justify-self-start">
                <Image src={logo} alt="Matías Bellido" width={32} height={32} priority className="w-8 h-8 object-contain" />
              </Link>

              {/* Desktop nav */}
              <nav className="col-start-2 hidden md:flex items-center gap-0.5 lg:gap-1 justify-self-center">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    /* px-2 entre 768 y 1023 px: con Servicios son 6 pestañas y a
                       768 px en español no entraban en la píldora */
                    className={`px-2 lg:px-4 py-2 rounded-full text-sm font-medium transition-all relative ${
                      item.id === "contact"
                        ? /* Contacto destacado: píldora cyan con borde y halo suave */
                          `ml-1 border border-cyan/45 bg-cyan/10 font-semibold text-cyan shadow-[0_0_18px_rgb(0_229_255/0.18)] hover:bg-cyan/20 hover:shadow-[0_0_26px_rgb(0_229_255/0.32)] ${activeSection === item.id ? "bg-cyan/20" : ""}`
                        : activeSection === item.id
                          ? "text-cyan"
                          : "text-fg-soft hover:text-cyan"
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && item.id !== "contact" && (
                      <motion.div
                        layoutId="activeSection"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyan rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                ))}
              </nav>

              {/* Right side */}
              <div className="col-start-3 flex shrink-0 items-center gap-2 justify-self-end">
                <button
                  onClick={handleLangToggle}
                  className="flex min-h-[44px] items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-cyan/10 transition-colors touch-manipulation"
                  /* El nombre incluye el texto visible (ES/EN): WCAG 2.5.3 */
                  aria-label={lang === "es" ? "Idioma: ES. Cambiar a inglés" : "Language: EN. Switch to Spanish"}
                >
                  <Languages className="w-4 h-4 text-cyan" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={lang}
                      initial={{ opacity: 0, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 3 }}
                      transition={{ duration: 0.15 }}
                      className="text-xs uppercase font-mono text-fg-soft"
                    >
                      {lang}
                    </motion.span>
                  </AnimatePresence>
                </button>

                <button
                  onClick={toggleTheme}
                  className="grid min-h-[44px] min-w-[44px] place-items-center p-2 rounded-full hover:bg-cyan/10 transition-colors touch-manipulation"
                  aria-label={lang === "es" ? (isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro") : isDark ? "Switch to light theme" : "Switch to dark theme"}
                >
                  <AnimatePresence mode="wait">
                    {isDark ? (
                      <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                        <Sun className="w-4 h-4 text-cyan" />
                      </motion.div>
                    ) : (
                      <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                        <Moon className="w-4 h-4 text-cyan" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>

                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden grid min-h-[44px] min-w-[44px] place-items-center p-2 rounded-full hover:bg-cyan/10 transition-colors touch-manipulation"
                  aria-label={lang === "es" ? (mobileMenuOpen ? "Cerrar menú" : "Abrir menú") : mobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5 text-cyan" /> : <Menu className="w-5 h-5 text-cyan" />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.nav
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="md:hidden mt-2 glass-nav rounded-2xl p-4 flex flex-col gap-1"
                >
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => { setMobileMenuOpen(false); handleNavClick(item.id); }}
                      className={`px-4 py-3 rounded-full text-sm font-medium transition-all ${
                        item.id === "contact"
                          ? "mt-1 border border-cyan/45 bg-cyan/10 font-semibold text-cyan shadow-[0_0_18px_rgb(0_229_255/0.18)]"
                          : activeSection === item.id ? "bg-cyan/10 text-cyan" : "text-fg-soft hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}