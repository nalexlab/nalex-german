import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";
import { businessContact } from "@/lib/site-config";
export const metadata=pageMetadata({path:"/booking",title:"German Courses & Dates",description:"Browse upcoming online German courses, dates, prices and available places at NALEX LAB."});

const courses = [
  { title: "A2+ Refresher & Exam Preparation", schedule: "4 weeks · Mon, Wed, Fri · 10:00–11:30 (German time)", details: "24 units · €155 incl. 19% VAT per person", included: "Materials included · Grammar book included – yours to keep." },
  { title: "B1+ Conversation & Speaking Exam Preparation", schedule: "4 consecutive Saturdays · 11:00–13:15 · start by arrangement", details: "12 units · €89 per person incl. 19% VAT", included: "Materials included" },
  { title: "Technical German 1:1 (B2+)", schedule: "6 weeks · 6 sessions of 90 minutes · by individual arrangement", details: "12 units · €599 incl. 19% VAT", included: "Materials included" },
  { title: "Technical German – Small Group Training (B2+)", schedule: "4 weeks · start and schedule agreed when enough participants register", details: "16 units · €179 per person incl. 19% VAT", included: "Materials included · Enquire without obligation" },
];

export default function Booking() {
  return <><Navbar /><main><section className="grid-lines"><div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"><h1 className="display text-4xl font-semibold sm:text-6xl">Courses &amp; Dates</h1><p className="mt-5 max-w-xl text-lg text-slate-600">A2+ starts in the first week of each month. Technical German 1:1 starts by individual arrangement; small-group training is available on request.</p><p className="mt-5 max-w-xl text-lg text-slate-600">The B1+ speaking and exam training runs on four consecutive Saturdays. The start date is agreed before booking, subject to availability.</p><p className="mt-5 text-lg text-slate-600">For course enquiries, contact us by email, phone or WhatsApp:</p><div className="mt-2 space-y-2 text-lg font-bold text-cobalt"><a className="block" href="mailto:info@nalex-german.de">info@nalex-german.de</a><a className="block" href={businessContact.phoneUrl}>Phone: {businessContact.phoneDisplay}</a><a className="block" href={businessContact.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp: {businessContact.whatsappDisplay}</a></div></div></section><section className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><div className="space-y-4">{courses.map((course)=><article key={course.title} className="rounded-2xl border border-slate-200 p-5 sm:p-6"><div className="grid gap-5 sm:grid-cols-[minmax(12rem,1fr)_minmax(18rem,1.5fr)] sm:items-center"><h2 className="display text-2xl font-semibold">{course.title}</h2><div className="space-y-2 text-sm"><p className="font-semibold text-ink">{course.schedule}</p><p className="font-semibold text-ink">{course.details}</p><p className="font-bold text-cobalt">{course.included}</p></div></div></article>)}</div></section></main><Footer /></>;
}
