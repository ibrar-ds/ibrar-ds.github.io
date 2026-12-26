import { profile } from "@/content/profile";
export default function Home() {
  return (
    <main>
      <h1>{profile.name}</h1>
      {profile.role}
    </main>
  );
}
