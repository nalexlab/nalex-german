import Footer from "./Footer";
import type { Locale } from "@/lib/locale-routes";

export default function LegalLayout({ title, children, locale = "en" }: { title: string; children: React.ReactNode; locale?: Locale }) {
  const de = locale === "de";
  return <><a className="skip" href="#main">{de ? "Zum Inhalt" : "Skip to content"}</a>
    <main id="main"><article className="container legal-content"><a href={de ? "/de" : "/"}>← NALEX LAB</a><p>{de ? "Rechtliche Informationen" : "Legal information"}</p><h1>{title}</h1><div>{children}</div></article></main>
    <Footer locale={locale} /></>;
}
