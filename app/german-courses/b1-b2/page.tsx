import SpecialFormatPage from "@/components/SpecialFormatPage";
import { pageMetadata } from "@/lib/seo";

export const metadata=pageMetadata({"path":"/german-courses/b1-b2","title":"B1 German Conversation & Speaking Exam Preparation Online","description":"B1+ conversation and Goethe B1 speaking exam preparation online: four Saturdays, 12 teaching units, €89 incl. 19% VAT. Speaking practice, exam simulation and individual feedback."});

export default function B1Conversation(){return <SpecialFormatPage
  locale={"en"}
  eyebrow={"B1+ · Online"}
  title={"B1+ Conversation & Speaking Exam Preparation"}
  intro={"Practise speaking German confidently in conversations and prepare for the speaking module of the Goethe-Zertifikat B1. Build your fluency, structure your answers and receive individual feedback in four focused Saturday sessions."}
  duration={"4 weeks"}
  schedule={"4 consecutive Saturdays · 11:00–13:15 (German time)"}
  units={"12 units of 45 minutes"}
  price={"€89 incl. 19% VAT"}
  purposeTitle={"Speak with confidence"}
  purpose={"Practise active conversation, activate your vocabulary, express opinions and respond spontaneously. Focused corrections help you use German more confidently."}
  boundary={"Focused preparation for the B1 speaking module, not a complete B1 course or preparation for all exam modules. The external exam itself and any exam fees are not included. The package covers four consecutive Saturdays, without automatic renewal."}
  audienceTitle={"Who is it for?"}
  audience={"For learners with existing B1 knowledge who want to improve their oral communication or prepare for the B1 speaking exam. Start date agreed before booking, subject to availability."}
  contentTitle={"Four sessions"}
  content={["Session 1: Plan together, make suggestions and discuss options.","Session 2: Structure and present a topic.","Session 3: Respond to questions, give and receive feedback.","Session 4: Speaking exam simulation with individual feedback."]}
  included={["Learning materials included"]}
  schema={{"name":"B1+ Conversation & Speaking Exam Preparation","description":"B1+ conversation and Goethe B1 speaking exam preparation online: four Saturdays, 12 teaching units, €89 incl. 19% VAT. Speaking practice, exam simulation and individual feedback.","price":"89","url":"/german-courses/b1-b2","workload":"12 units of 45 minutes"}}
/>;}
