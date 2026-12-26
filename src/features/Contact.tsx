import { profile } from "@/content/profile";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import Draft from "./Draft";
import Note from "./Note";
export default function Contact({
  email,
  cv = false,
}: {
  email?: string;
  cv?: boolean;
}) {
  return (
    <>
      {cv && (
        <section id="resume" className="block">
          <span className="eyebrow">Resume</span>
          <h2>Project experience</h2>
          <p>
            My work spans customer retention, demand forecasting and route
            planning. The one-page CV includes the methods, evaluation results
            and source links for my projects.
          </p>
          <div className="actions">
            <a
              className="btn primary"
              href="/ibrar-ahmad-cv.pdf"
              download="Ibrar-Ahmad-Data-Scientist.pdf"
            >
              <Download size={18} />
              Download CV
            </a>
            <a className="btn" href="/ibrar-ahmad-cv.pdf">
              <FileText size={18} />
              View PDF
            </a>
          </div>
        </section>
      )}
      <section className="block" id="contact">
        <span className="eyebrow">Contact</span>
        <h2>Get in touch</h2>
        <div className="grid12 !items-start">
          <div className="col-span-5">
            <p>
              For opportunities, collaborations or questions about a project,
              connect with me on LinkedIn. You can also explore the code on
              GitHub.
            </p>
            <div className="actions">
              <a className="btn primary" href={profile.linkedin}>
                LinkedIn <ArrowUpRight size={18} />
              </a>
              <a className="btn" href={profile.github}>
                GitHub <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="col-span-7 bg-[var(--panel)] p-6 rounded-2xl min-w-0">
            {email ? <Draft email={email} /> : <Note />}
          </div>
        </div>
      </section>
    </>
  );
}
