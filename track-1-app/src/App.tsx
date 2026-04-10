import { useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

function App() {
  const [entry, setEntry] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const quotes = useQuery(api.quotes.getQuotes) ?? [];
  const addQuote = useMutation(api.quotes.addQuote);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEntry = entry.trim();

    if (!trimmedEntry) {
      return;
    }

    setIsSubmitting(true);
    try {
      await addQuote({ text: trimmedEntry });
      setEntry("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(254,243,199,0.95),_rgba(255,255,255,1)_45%,_rgba(224,231,255,0.85))] px-4 py-12 text-slate-900">
      <section className="flex w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border border-amber-100 bg-white/85 shadow-[0_24px_80px_rgba(15,23,42,0.16)] backdrop-blur md:flex-row">
        <div className="flex flex-1 flex-col justify-between gap-8 bg-slate-900 px-8 py-10 text-slate-50 md:px-10">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
              Quote Board
            </p>
            <h1 className="max-w-md text-4xl font-black leading-tight md:text-5xl">
              Save a thought and see it appear instantly.
            </h1>
            <p className="max-w-lg text-base leading-7 text-slate-300">
              Write a short quote, submit it to Convex, and keep a live list of
              everything you have added.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-slate-200">
            <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
              React UI
            </div>
            <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
              Tailwind layout
            </div>
            <div className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
              Convex database
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-6 px-6 py-8 md:px-8 md:py-10">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              New Entry
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={entry}
                onChange={(event) => setEntry(event.target.value)}
                placeholder="Type a quote or note..."
                className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
              />
              <button
                type="submit"
                disabled={isSubmitting || entry.trim().length === 0}
                className="rounded-2xl bg-amber-400 px-5 py-3 text-sm font-bold uppercase tracking-[0.18em] text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
              >
                {isSubmitting ? "Saving..." : "Submit"}
              </button>
            </div>
          </form>

          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900">Entries</h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
              {quotes.length} total
            </span>
          </div>

          <div className="flex max-h-[26rem] flex-col gap-3 overflow-y-auto pr-1">
            {quotes.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center text-slate-500">
                No entries yet. Add the first one above.
              </div>
            ) : (
              quotes.map((quote) => (
                <article
                  key={quote._id}
                  className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-amber-300">
                    {String(quote.text.length).padStart(2, "0")}
                  </div>
                  <div className="flex-1">
                    <p className="text-base leading-7 text-slate-700">
                      {quote.text}
                    </p>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
