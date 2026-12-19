import SpecialFormatPage from "@/components/SpecialFormatPage";
import { pageMetadata } from "@/lib/seo";

export const metadata=pageMetadata({"path":"/german-courses/a2","title":"Online A2 German Refresher & Exam Preparation","description":"A2+ German refresher and Goethe A2 exam preparation online: grammar, listening, reading, writing and speaking. 4 weeks, 24 lessons, €155 incl. 19% VAT, grammar book and materials."});

export default function A2Refresher(){return <SpecialFormatPage
  locale={"en"}
  eyebrow={"A2+ · Online"}
  title={"A2+ Refresher & Exam Preparation"}
  intro={"You have already studied German at A2 level but still feel unsure about verb forms or building longer sentences? Consolidate your grammar systematically, apply it in speaking and writing, and prepare for an A2 exam or your next course at B1."}
  duration={"4 weeks"}
  schedule={"Monday, Wednesday, Friday · 10:00–11:30 (German time)"}
  units={"24 units of 45 minutes"}
  price={"€155 incl. 19% VAT"}
  purposeTitle={"Consolidate A2 German"}
  purpose={"Strengthen your A2 grammar using our learning method for irregular verbs and subordinate clauses. Apply what you learn in spoken and written exercises."}
  boundary={"Existing A2 knowledge is required. This course consolidates A2 and provides preparation for an external A2 exam; the exam itself and any exam fees are not included. It also helps you prepare for B1."}
  audienceTitle={"A2 exam preparation"}
  audience={"Practise listening, reading, writing and speaking tasks based on the Goethe-Zertifikat A2 format, including an exam simulation and feedback on your individual errors."}
  contentTitle={"The focus"}
  content={["Learn and practise irregular verbs systematically using a specially developed learning method.","Build subordinate clauses and use different types of subordinate clauses confidently.","Strengthen grammar through your own sentences, conversations and focused exercises.","Practise all four exam skills: listening, reading, writing and speaking.","Exam simulation and individual error analysis."]}
  included={["Materials included","A grammar book from an established publisher is included in the course price. You receive your own book to use during the course and keep afterwards."]}
  emphasizeIncluded={true}
  schema={{"name":"A2+ Refresher & Exam Preparation","description":"A2+ German refresher and Goethe A2 exam preparation online: grammar, listening, reading, writing and speaking. 4 weeks, 24 lessons, €155 incl. 19% VAT, grammar book and materials.","price":"155","url":"/german-courses/a2","workload":"24 units of 45 minutes"}}
/>;}
