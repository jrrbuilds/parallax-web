import WaitlistForm from "@/components/WaitlistForm";
import Link from "next/link";

export default function ListenerLandingPage() {
  return (
    <main className="min-h-screen px-6 py-16 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-3xl">
        <header className="mb-16 flex items-center justify-between">
          <div className="font-display text-2xl font-semibold">Parallax</div>
          <Link
            href="/"
            className="text-sm text-ink/60 underline-offset-4 hover:text-ink hover:underline"
          >
            For writers
          </Link>
        </header>

        <section className="mb-16">
          <h1 className="mb-6 text-5xl font-medium leading-tight sm:text-6xl">
            Press play. Hear every side.
          </h1>
          <p className="text-xl text-ink/70">
            Curated audio streams of political writing. You choose the topic
            and how you want to hear it. We don&apos;t personalize what
            perspectives you&apos;re exposed to.
          </p>
        </section>

        <section className="mb-16 rounded-lg border border-ink/10 bg-white/60 p-8">
          <h2 className="mb-4 text-2xl">Get early access</h2>
          <p className="mb-6 text-ink/70">
            Placeholder content — listener-facing design coming after the
            writer page is dialed in.
          </p>
          <WaitlistForm source="listener" />
        </section>

        <footer className="text-sm text-ink/40">
          Parallax · audioparallax.com
        </footer>
      </div>
    </main>
  );
}
