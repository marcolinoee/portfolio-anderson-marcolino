"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE, VERTENTE_OPTIONS } from "@/data/portfolio";
import type { Vertente } from "@/types/portfolio";

interface NavbarProps {
  activeVertente: Vertente;
  onChangeVertente: (vertente: Vertente) => void;
}

export function Navbar({ activeVertente, onChangeVertente }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-paper/95 backdrop-blur-md border-b border-hairline"
          : "bg-paper border-b border-hairline/70"
      }`}
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#topo"
          className="flex items-center gap-3 shrink-0 group focus-visible:rounded-sm"
          aria-label="Início — Anderson Marcolino"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center border border-ink bg-surface text-ink tabular-nums-mono text-xs font-medium tracking-wider transition-colors group-hover:bg-ink group-hover:text-surface">
            {PROFILE.initials}
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-editorial text-[17px] font-medium tracking-[-0.01em] text-ink">
              {PROFILE.name}
            </span>
            <span className="tabular-nums-mono text-[10px] tracking-[0.08em] uppercase text-ink-muted">
              {PROFILE.crea}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap py-1 border-b border-transparent hover:border-ink/40"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Filtro de ênfase por vertente"
            className="hidden md:flex items-center border border-hairline bg-surface p-0.5 rounded-[2px]"
          >
            {VERTENTE_OPTIONS.map((option) => {
              const active = activeVertente === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeVertente(option.id)}
                  aria-pressed={active}
                  title={option.description}
                  className={`px-2.5 py-1 text-[11px] font-medium tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap rounded-[1px] ${
                    active
                      ? "bg-ink text-surface"
                      : "text-ink-secondary hover:text-ink hover:bg-subtle/70"
                  }`}
                >
                  {option.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink hover:border-ink/50 cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Subtle status strip when an emphasis lens is active */}
      {activeVertente !== "todos" && (
        <div className="bg-subtle border-t border-hairline/80">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-1.5 flex items-center justify-between gap-4 text-[11.5px] text-ink-secondary">
            <span>
              <span className="tabular-nums-mono uppercase tracking-[0.08em] text-ink mr-2">
                Ênfase ativa:
              </span>
              {VERTENTE_OPTIONS.find((v) => v.id === activeVertente)?.description}
            </span>
            <button
              type="button"
              onClick={() => onChangeVertente("todos")}
              className="tabular-nums-mono uppercase tracking-[0.06em] text-ink underline underline-offset-4 hover:text-eng shrink-0 cursor-pointer"
            >
              Limpar
            </button>
          </div>
        </div>
      )}

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="menu-mobile"
          className="lg:hidden border-t border-hairline bg-surface animate-fade-in"
        >
          <nav
            aria-label="Navegação mobile"
            className="mx-auto max-w-[1220px] px-5 py-5 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-2.5 border-b border-hairline/60 text-[15px] text-ink hover:text-eng transition-colors"
              >
                <span>{link.label}</span>
                <span className="tabular-nums-mono text-[11px] text-ink-muted">
                  0{idx + 1}
                </span>
              </a>
            ))}

            <div className="pt-4">
              <p className="tabular-nums-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted mb-2.5">
                Ênfase por vertente
              </p>
              <div className="grid grid-cols-2 gap-2">
                {VERTENTE_OPTIONS.map((option) => {
                  const active = activeVertente === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        onChangeVertente(option.id);
                        setMenuOpen(false);
                      }}
                      aria-pressed={active}
                      className={`px-3 py-2 text-left text-[12px] border transition-colors cursor-pointer ${
                        active
                          ? "border-ink bg-ink text-surface"
                          : "border-hairline bg-paper text-ink-secondary hover:border-ink/40"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
