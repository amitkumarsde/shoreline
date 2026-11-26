import { templateData } from "@content/template-data";
import Link from "next/link";

// Shown for a wrong or old link.
export default function NotFound() {
  const t = templateData.notFound;
  return (
    <main className="content grid min-h-[100cqh] place-items-center px-6 text-center">
      <div className="grid gap-3">
        <h1 className="font-display text-3xl">{t.title}</h1>
        <p className="text-ink/80">{t.text}</p>
        <Link
          href="/"
          className="mx-auto mt-2 inline-flex min-h-12 items-center px-4 font-medium underline underline-offset-4"
        >
          {t.home}
        </Link>
      </div>
    </main>
  );
}
