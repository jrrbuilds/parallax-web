"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type WaitlistFormProps = {
  source: "creator" | "listener";
};

type SubmitState = "idle" | "submitting" | "success" | "error";

export default function WaitlistForm({ source }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");
    setErrorMessage("");

    // Light client-side validation. Postgres will reject malformed emails too,
    // but better UX to catch obvious issues here.
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !trimmed.includes("@")) {
      setState("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    const { error } = await supabase
      .from("waitlist")
      .insert({ email: trimmed, source });

    if (error) {
      setState("error");
      // The unique constraint on email gives a specific error code we can
      // translate into a friendly message.
      if (error.code === "23505") {
        setErrorMessage("You're already on the list. Thanks!");
      } else {
        setErrorMessage("Something went wrong. Please try again.");
        console.error("Waitlist submission error:", error);
      }
      return;
    }

    setState("success");
    setEmail("");
  }

  if (state === "success") {
    return (
      <div className="text-ink/80 font-medium">
        You&apos;re on the list. We&apos;ll be in touch.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        disabled={state === "submitting"}
        className="flex-1 rounded-md border border-ink/20 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={state === "submitting"}
        className="rounded-md bg-ink px-6 py-3 font-medium text-cream transition hover:bg-amber disabled:opacity-50"
      >
        {state === "submitting" ? "Joining..." : "Join waitlist"}
      </button>
      {state === "error" && (
        <p className="text-sm text-amber sm:absolute sm:mt-16">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
