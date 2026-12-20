"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { localizedPath, type Locale } from "@/lib/locale-routes";

const links = {
  de: [["Start","/de"],["A2+ Vertiefung","/de/deutschkurse/a2"],["B1 Sprechtraining","/de/deutschkurse/b1-b2"],["Technisches Deutsch","/de/deutsch-fuer-den-beruf/technisches-deutsch"],["Über NALEX","/de#about"],["Kontakt","/de#contact"]],
  en: [["Home","/"],["A2+ Refresher","/german-courses/a2"],["B1 Speaking","/german-courses/b1-b2"],["Technical German","/professional-german/technical-german"],["About","/#about"],["Contact","/#contact"]],
};

export default function Navbar({locale = "en"}: {locale?: Locale}) {
  const de = locale === "de";
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => { setQuery(window.location.search); }, []);
  const booking = de ? "/de/buchung" : "/booking";
  const other = de ? "en" : "de";
  const bookingLabel = de ? "Termine & Preise" : "Dates & Prices";
  return <header className="header"><div className="container head-inner">
    <a className="brand" href={de ? "/de" : "/"} aria-label="NALEX LAB"><strong>NALEX</strong><span>LAB</span></a>
    <nav id="primary-nav" aria-label={de ? "Hauptnavigation" : "Main navigation"} className={open ? "open" : undefined}>
      {links[locale].map(([label, href]) => <a key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="mobile-book" href={booking} onClick={() => setOpen(false)}>{bookingLabel}</a>
    </nav>
    <div className="head-actions"><a className="nav-book" href={booking}>{bookingLabel}</a><a className="lang" href={localizedPath(path, other) + query} hrefLang={other} lang={other}>{other.toUpperCase()}</a><button type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(v => !v)}>{de ? "Menü" : "Menu"}</button></div>
  </div></header>;
}
