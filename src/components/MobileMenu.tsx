"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { navLinks } from "@/components/nav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/config/site";
import { telLink } from "@/lib/whatsapp";

/**
 * Mobil ve tablet menüsü.
 * Panel <body> altına taşınır: başlıktaki backdrop-filter, içindeki fixed öğeleri
 * başlığın kutusuna hapsettiği için panel başlığın içinde görünmez kalıyordu.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Sayfa değişince menüyü kapat (render sırasında, efekt kullanmadan).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;

    // Arkadaki içerik etkileşime kapanır, sayfa kaymaz.
    const background = [document.getElementById("icerik"), document.querySelector("footer"), document.getElementById("mobil-eylem")];
    background.forEach((el) => el?.setAttribute("inert", ""));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    panel?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle?.focus();
        return;
      }
      // Odak, panel ile kapatma düğmesi arasında döner.
      if (e.key === "Tab" && panel && toggle) {
        const items = [toggle, ...panel.querySelectorAll<HTMLElement>("a, button")];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    // Geniş ekrana geçilirse menüyü kapat.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onMq);

    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      background.forEach((el) => el?.removeAttribute("inert"));
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        className="relative -mr-3 flex h-12 w-12 items-center justify-center"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" className="relative block h-3 w-6">
          <span
            className={`absolute left-0 h-px w-6 bg-charcoal transition-transform duration-500 ease-[var(--ease-silk)] ${
              open ? "top-1/2 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 h-px w-6 bg-charcoal transition-transform duration-500 ease-[var(--ease-silk)] ${
              open ? "top-1/2 -rotate-45" : "bottom-0"
            }`}
          />
        </span>
      </button>

      {open &&
        createPortal(
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Menü"
            className="menu-panel fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-porcelain md:top-[5.25rem]"
          >
            <nav aria-label="Mobil menü" className="wrap flex min-h-full flex-col pt-6 pb-10">
              <ul>
                {navLinks.map((l, i) => (
                  <li key={l.href} className="menu-item border-b border-line" style={{ ["--i" as string]: i }}>
                    <Link
                      href={l.href}
                      className="serif flex items-baseline justify-between py-5 text-[2.7rem] leading-none md:text-[3.2rem]"
                      onClick={() => setOpen(false)}
                      aria-current={pathname.replace(/\/$/, "") === l.href.replace(/\/$/, "") ? "page" : undefined}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="menu-item mt-auto pt-12" style={{ ["--i" as string]: navLinks.length }}>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton className="sm:flex-1" />
                  <a href={telLink} className="btn btn-line sm:flex-1">{site.phone.display}</a>
                </div>
                <address className="t-small mt-8 text-muted not-italic">
                  {site.address.street}
                  <br />
                  {site.address.district} / {site.address.city}
                </address>
              </div>
            </nav>
          </div>,
          document.body,
        )}
    </div>
  );
}
