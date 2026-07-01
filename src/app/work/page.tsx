import Link from "next/link";
import { projects } from "@/lib/projects";

export default function Work() {
  return (
    <main>
      <p>Work Page</p>
      <ul>
        {projects.map(p => (
          <li key={p.id}>
            <Link href={`/work/${p.slug}`}>{p.slug}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
