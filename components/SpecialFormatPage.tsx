import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Clock3, Monitor } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { CourseStructuredData } from "./StructuredData";
import type { Locale } from "@/lib/locale-routes";

type FormatPageProps = {
  locale: Locale;
  eyebrow: string;
  title: string;
  intro: string;
  duration: string;
  schedule: string;
  units: string;
  price: string;
  purposeTitle: string;
  purpose: string;
  boundary: string;
  audienceTitle: string;
  audience: string;
  contentTitle: string;
  content: string[];
  included: string[];
  emphasizeIncluded?: boolean;
  showIndividualTraining?: boolean;
  accent?: "course" | "technical";
  schema: { name: string; description: string; price: string; url: string; workload: string };
};

// Match the technical hero facts panel: 10% white over ink.
const technicalFactsBackground = "bg-[color-mix(in_srgb,white_10%,theme(colors.ink))]";

export default function SpecialFormatPage({ locale, eyebrow, title, intro, duration, schedule, units, price, purposeTitle, purpose, boundary, audienceTitle, audience, contentTitle, content, included, emphasizeIncluded = false, accent = "course", schema, showIndividualTraining = false }: FormatPageProps) {
  const de = locale === "de";
  const technical = accent === "technical";
  const individualPrimary = technical && showIndividualTraining;
  const contactHref = de ? "/de#contact" : "/#contact";
  const bookingHref = de ? "/de/buchung" : "/booking";
  const priceEffectiveDate = de ? "Für Kursstarts ab 01.01.2027" : "For courses starting from 1 January 2027";
  const heroTitle = individualPrimary ? (de ? "Technisches Deutsch 1:1" : "Technical German 1:1") : title;
  const heroIntro = individualPrimary ? (de ? "Individuelles Online-Training für Ingenieur:innen und technische Fachkräfte ab B2. Die Inhalte richten sich nach Ihrem technischen Berufsfeld, Ihren Aufgaben und sprachlichen Anforderungen." : "Individual online training for engineers and technical professionals from B2. Training content is tailored to your technical field, professional tasks and communication needs.") : intro;
  const CardHeading = technical ? "h3" : "h2";
  const facts = individualPrimary ? [
    [de ? "Dauer" : "Duration", de ? "6 Wochen" : "6 weeks", CalendarDays],
    [de ? "Zeiten" : "Schedule", de ? "6 Termine à 90 Minuten · einmal pro Woche · nach individueller Vereinbarung" : "6 sessions of 90 minutes · once a week · by individual arrangement", Clock3],
    [de ? "Unterricht" : "Tuition", de ? "12 UE à 45 Minuten" : "12 units of 45 minutes", Monitor],
    [de ? "Preis" : "Price", de ? "599 € inkl. 19 % MwSt." : "€599 incl. 19% VAT", Check],
  ] as const : [
    [de ? "Dauer" : "Duration", duration, CalendarDays],
    [de ? "Zeiten" : "Schedule", schedule, Clock3],
    [de ? "Unterricht" : "Tuition", units, Monitor],
    [de ? "Preis" : "Price", price, Check],
  ] as const;

  return <><CourseStructuredData locale={locale} name={schema.name} description={schema.description} price={schema.price} url={schema.url} workload={schema.workload} /><Navbar locale={locale} /><main>
    <section className={`relative overflow-hidden ${technical ? "bg-ink text-white" : "grid-lines"}`}>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-28">
        <div><p className={`eyebrow ${technical ? "text-lime" : ""}`}>{eyebrow}</p><h1 className="display mt-5 max-w-4xl text-5xl font-bold leading-[.96] sm:text-7xl">{heroTitle}</h1><p className={`mt-7 max-w-2xl text-xl leading-relaxed ${technical ? "text-slate-300" : "text-slate-600"}`}>{heroIntro}</p>{individualPrimary && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{de ? "Im Mittelpunkt stehen technischer Fachwortschatz, das Erklären komplexer Sachverhalte, Projektkommunikation sowie die sprachliche Vorbereitung auf Besprechungen und Präsentationen." : "Focus on technical vocabulary, explaining complex processes, project communication and preparing for meetings and presentations in German."}</p>}<div className="mt-9 flex flex-wrap gap-3"><Link href={individualPrimary ? contactHref : bookingHref} className={`inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 ${technical ? "bg-lime text-ink" : "bg-cobalt text-white hover:bg-ink"}`}>{individualPrimary ? (de ? "Einzeltraining anfragen" : "Enquire about individual training") : (de ? "Termine ansehen" : "View dates")}<ArrowRight size={16} /></Link><Link href={individualPrimary ? "#group-training" : (de ? "/de" : "/")} className={`rounded-full border px-5 py-3.5 text-sm font-bold ${technical ? "border-white/20 text-white" : "border-slate-200 bg-white"}`}>{individualPrimary ? (de ? "Kleingruppentraining" : "Small-group training") : (de ? "Alle Formate" : "All formats")}</Link></div></div>
        <div className={`grid content-start gap-3 rounded-[2rem] p-6 sm:p-8 ${technical ? "bg-white/10" : "bg-white shadow-float"}`}>{facts.map(([label, value, Icon]) => <div key={label} className={`flex items-start gap-4 border-b pb-4 last:border-0 last:pb-0 ${technical ? "border-white/10" : "border-slate-100"}`}><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${technical ? "bg-lime text-ink" : "bg-mist text-cobalt"}`}><Icon size={19} /></span><div><p className={`text-xs font-bold uppercase tracking-widest ${technical ? "text-slate-400" : "text-slate-400"}`}>{label}</p><p className="mt-1 font-bold">{value}</p>{(label === "Preis" || label === "Price") && <p className={`mt-1 text-xs ${technical ? "text-slate-300" : "text-slate-600"}`}>{priceEffectiveDate}</p>}</div></div>)}<div className={`flex items-start gap-4 border-t pt-4 ${technical ? "border-white/10" : "border-slate-100"}`}><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${technical ? "bg-lime text-ink" : "bg-mist text-cobalt"}`}><Check size={19}/></span><div><p className="text-xs font-bold uppercase tracking-widest text-slate-400">{de ? "Inklusive" : "Included"}</p>{included.map((item)=><p key={item} className={`mt-1 ${emphasizeIncluded ? "font-bold" : ""}`}>{item}</p>)}</div></div></div>
      </div>
    </section>
    {technical && showIndividualTraining && (
      <section aria-labelledby="technical-course-approach" className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className={`rounded-[2rem] ${technicalFactsBackground} px-7 py-10 text-white sm:px-12 sm:py-14 lg:px-16`}>
          <p className="eyebrow text-lime">{de ? "WARUM NALEX LAB?" : "WHY NALEX LAB?"}</p>
          <h2 id="technical-course-approach" className="display mt-4 max-w-4xl text-4xl font-bold sm:text-5xl">
            {de ? "Aus der Industrie. Für die Projektpraxis." : "Industry experience. Real project communication."}
          </h2>
          <p className="mt-6 max-w-3xl text-lg font-bold leading-relaxed sm:text-xl">
            {de ? "Technische Industrieerfahrung trifft auf professionelle Sprachvermittlung." : "Technical industry experience combined with professional language teaching."}
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-200">
            {de ? "Sie wenden Deutsch in praxisnahen beruflichen Situationen an: Sie klären Anforderungen, besprechen technische Probleme, erklären Prozesse und begründen Entscheidungen. Im Einzeltraining orientieren sich die Aufgaben an Ihrem eigenen technischen Arbeitsgebiet." : "Practise German in realistic professional situations: clarify requirements, discuss technical problems, explain processes and justify decisions. Individual training is tailored to your own technical field."}
          </p>
          <p className="mt-6 max-w-3xl border-l-4 border-lime pl-4 text-lg font-bold leading-relaxed sm:text-xl">
            {de ? "Sie lernen nicht nur, wie man etwas auf Deutsch sagt. Sie üben, wie man in einem technischen Projekt auf Deutsch handelt." : "You do not just learn what to say in German. You practise communicating and taking action in German during a technical project."}
          </p>
        </div>
      </section>
    )}
    <section id={individualPrimary ? "group-training" : undefined} className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 lg:px-8">{individualPrimary && <div className="mb-12 grid gap-8 rounded-[2rem] border border-white/20 bg-[#0f3d26] p-7 text-white sm:p-10 lg:grid-cols-[1.15fr_.85fr] lg:p-12"><div><h2 className="display text-4xl font-bold">{de ? "Technisches Deutsch – Kleingruppentraining" : "Technical German – Small Group Training"}</h2><p className="mt-5 leading-relaxed">{de ? "Praxisorientiertes Online-Gruppentraining auf B2+ für Ingenieur:innen und technische Fachkräfte. Im Mittelpunkt stehen technische Projektkommunikation und eine realitätsnahe Projektsimulation." : "Practical online group training at B2+ for engineers and technical professionals, focused on technical project communication and realistic project simulation."}</p><p className="mt-4 leading-relaxed">{de ? "Der Kurs findet bei ausreichender Teilnehmerzahl statt. Melden Sie unverbindlich Ihr Interesse an; Beginn und Termine werden anschließend abgestimmt." : "The course runs when enough participants register. Express your interest without obligation; the start and schedule will then be agreed."}</p><a href={de ? "mailto:info@nalex-german.de?subject=Interesse%20an%20Technischem%20Deutsch%20in%20der%20Kleingruppe" : "mailto:info@nalex-german.de?subject=Interest%20in%20Technical%20German%20Small%20Group%20Training"} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-[#0f3d26] hover:bg-white/90">{de ? "Interesse unverbindlich anmelden" : "Register your interest"}<ArrowRight size={16} aria-hidden="true" /></a></div><ul className={`grid content-start gap-3 rounded-2xl p-6 text-gray-200 sm:p-8 ${technicalFactsBackground}`}><li>{de ? "Dauer: " : "Duration: "}{duration}</li><li>{de ? "Umfang: " : "Tuition: "}{units}</li><li>{schedule}</li><li className="font-bold text-white">{price}<span className="mt-1 block text-xs font-normal text-slate-300">{priceEffectiveDate}</span></li>{included.map(item => <li key={item}>{item}</li>)}</ul></div>}{technical && <h2 className="display mb-8 text-4xl font-bold">{de ? "Das trainieren Sie im Gruppenkurs" : "What you practise in the group course"}</h2>}<div className="grid gap-5 lg:grid-cols-3"><article className="rounded-2xl border border-slate-200 p-7"><p className="eyebrow">01</p><CardHeading className="display mt-4 text-3xl font-bold">{purposeTitle}</CardHeading><p className="mt-5 leading-relaxed text-slate-600">{purpose}</p></article><article className={`rounded-2xl border border-slate-200 p-7${technical ? " bg-mist" : ""}`}><p className="eyebrow">02</p><CardHeading className="display mt-4 text-3xl font-bold">{audienceTitle}</CardHeading><p className="mt-5 leading-relaxed text-slate-600">{audience}</p></article><article className={`rounded-2xl p-7 ${technical ? "bg-ink text-white" : "bg-mist"}`}><p className={`eyebrow ${technical ? "text-lime" : ""}`}>03</p><CardHeading className="display mt-4 text-3xl font-bold">{contentTitle}</CardHeading><ul className={`mt-6 space-y-3 ${technical ? "text-slate-300" : "text-slate-600"}`}>{content.map((item) => <li key={item} className="flex gap-3"><Check size={18} className={`mt-0.5 shrink-0 ${technical ? "text-lime" : "text-cobalt"}`} />{item}</li>)}</ul></article></div><div className="mt-8 rounded-2xl border-l-4 border-cobalt bg-mist p-6"><p className="font-semibold text-ink">{boundary}</p></div></section>
    <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8"><div className={`flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 sm:flex-row sm:items-center sm:p-12 ${technical ? "bg-ink text-white" : "bg-cobalt text-white"}`}><div><p className={`eyebrow ${technical ? "text-lime" : "text-blue-100"}`}>NALEX LAB</p><h2 className="display mt-3 text-4xl font-bold">{individualPrimary ? (de ? "Einzeltraining individuell vereinbaren" : "Arrange your individual training") : (de ? "Nächsten Termin auswählen" : "Choose your next date")}</h2></div><Link href={individualPrimary ? contactHref : bookingHref} className={`inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold ${technical ? "bg-lime text-ink" : "bg-white text-cobalt"}`}>{individualPrimary ? (de ? "Einzeltraining anfragen" : "Enquire about individual training") : (de ? "Kurse & Termine" : "Courses & dates")}<ArrowRight size={16} /></Link></div></section>
  </main><Footer locale={locale} /></>;
}
