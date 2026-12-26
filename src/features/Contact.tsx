import { profile } from "@/content/profile";
import { ArrowUpRight } from "lucide-react";
import Draft from "./Draft";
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
          <h2>Resume</h2>
          <p>
            Ibrar Ahmad · Data Scientist working with Python, retail analytics
            and machine learning.
          </p>
          <a href="/ibrar-ahmad-cv.pdf">View PDF</a> ·{" "}
          <a
            download="Ibrar-Ahmad-Data-Scientist.pdf"
            href="/ibrar-ahmad-cv.pdf"
          >
            Download resume
          </a>
        </section>
      )}
      <section id="contact" className="block">
        <span className="eyebrow">Contact</span>
        <h2>Get in touch</h2>
        <p>
          Have a question about the models or the code? You can find me and my
          project repositories on GitHub.
        </p>
        <a className="btn primary mt-6" href={profile.github}>
          Visit my GitHub <ArrowUpRight size={18} />
        </a>
        {email && <Draft email={email} />}
      </section>
    </>
  );
}
