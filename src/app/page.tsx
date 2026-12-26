import { profile } from "@/content/profile";
export default function Home() {
  return (
    <section className="wrap" id="home">
      <h1>{profile.name}</h1>
      {profile.role}
    </section>
  );
}
