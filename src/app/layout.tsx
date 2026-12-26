import "./hero.css";
import { links } from "@/content/nav";
import "./globals.css";
import Header from "@/components/Header";
import { profile } from "@/content/profile";
import { ArrowUp } from "lucide-react";
const init =
  "try{let t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body id="top">
        <a tabIndex={0} className="skip" href="#main">
          Skip to content
        </a>
        <Header links={links} />
        <main tabIndex={-1} id="main">
          {children}
        </main>
        <footer className="wrap flex flex-wrap gap-6 justify-between items-center">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </body>
    </html>
  );
}
