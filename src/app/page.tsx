import { background } from "@/content/background";
import { meta, person } from "@/lib/seo";
export const metadata = meta(
  "Ibrar Ahmad | Data Scientist",
  "Explore Ibrar Ahmad’s work in retail analytics, churn prediction and graph search, and experiment with a classification threshold.",
);
import Contact from "@/features/Contact";
import Work from "@/features/Work";
import Skills from "@/components/Skills";
import Playground from "@/features/Playground";
import "./work.css";
import Gallery from "@/features/Gallery";
import { projects } from "@/content/projects";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import Image from "next/image";
export default function Home() {
  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: person }}
      />
      <section id="home" className="hero grid12">
        <div>
          <h1>{profile.name}</h1>
          <div className="role">{profile.role}</div>
          <p>
            I build tools that help retailers spot customers at risk of leaving
            and plan for shifts in demand.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              View projects <ArrowDownRight size={18} />
            </a>
            <a className="btn" href="#resume">
              Resume <ArrowDownRight size={18} />
            </a>
          </div>
          <div className="flex gap-6 mt-6 text-base font-semibold">
            <a href={profile.github}>
              GitHub <ArrowUpRight size={18} />
            </a>
            <a href={profile.linkedin}>
              LinkedIn <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <picture className="portrait">
          <source
            type="image/avif"
            sizes="(max-width: 400px) 90vw, (max-width: 900px) 360px, 420px"
            srcSet="/ibrar-ahmad-480.avif 480w, /ibrar-ahmad-720.avif 720w, /ibrar-ahmad-960.avif 960w"
          />
          <source
            type="image/webp"
            sizes="(max-width: 400px) 90vw, (max-width: 900px) 360px, 420px"
            srcSet="/ibrar-ahmad-480.webp 480w, /ibrar-ahmad-720.webp 720w, /ibrar-ahmad-960.webp 960w"
          />
          <Image
            src="/ibrar-ahmad-workspace.webp"
            width={1122}
            height={1402}
            alt="Ibrar Ahmad"
            loading="eager"
            fetchPriority="high"
            unoptimized
          />
        </picture>
      </section>
      <Gallery items={projects} />
      <Playground />
      <section className="block" id="about">
        <h2>About me</h2>
        <p>
          I’m interested in the decisions people make with a prediction. In my
          retail work, I compare models across time and look at the cost of both
          missed customers and unnecessary outreach. My goal is to make those
          trade-offs easy to see.
        </p>
      </section>
      <Skills />
      <Work />
      <Contact cv email={background.email} />
    </div>
  );
}
