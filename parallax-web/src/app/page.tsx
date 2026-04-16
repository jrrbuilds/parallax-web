import WaitlistForm from "@/components/WaitlistForm";
import Link from "next/link";

export default function CreatorLandingPage() {
  return (
    <main className="min-h-screen px-6 py-16 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-3xl">
        <header className="mb-16 flex items-center justify-between">
          <div className="font-display text-2xl font-semibold">Parallax</div>
          <Link
            href="/listeners"
            className="text-sm text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            For listeners
          </Link>
        </header>

        <section className="mb-16">
          <h1 className="mb-6 text-5xl font-medium leading-tight sm:text-6xl">
            Hear every side. Think for yourself.
          </h1>
          <p className="text-xl text-ink/70">
            An audio platform for political writing. Topic-first, not
            stance-first. No algorithmic personalization. No echo chambers.
          </p>
        </section>

        <section className="mb-16 rounded-lg border border-ink/10 bg-white/60 p-8">
          <h2 className="mb-4 text-2xl">For writers</h2>
          <p className="mb-6 text-ink/70">
            Placeholder content — full landing page design coming next. This
            scaffold confirms the design system, fonts, colors, and waitlist
            backend are working end to end.
          </p>
          <WaitlistForm source="creator" />
        </section>

        <footer className="text-sm text-ink/40">
          Parallax · audioparallax.com
        </footer>
      </div>
    </main>
  );
}
