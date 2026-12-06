import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/thanks")({
  validateSearch: (search: Record<string, unknown>) => ({
    code: typeof search.code === "string" ? search.code : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Thank You — Sakhi Suta" },
      {
        name: "description",
        content: "A thank-you from Sakhi Suta for supporting handloom and its artisans.",
      },
      { property: "og:title", content: "Thank You — Sakhi Suta" },
      {
        property: "og:description",
        content: "Your support keeps handloom alive. Thank you for shopping with Sakhi Suta.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ThanksPage,
});

function ThanksPage() {
  const { code } = Route.useSearch();

  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-secondary/35 px-4 py-14 sm:px-6 sm:py-20">
      <section className="w-full max-w-xl border border-gold/45 bg-card/95 px-6 py-9 text-center shadow-[var(--shadow-deep)] sm:px-12 sm:py-12">
        <h1 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          Thank you for shopping with Sakhi Suta
        </h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Your support keeps handloom alive.
        </p>

        {code ? (
          <>
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-primary">
              Your thank-you code
            </p>
            <div className="mt-3 border border-dashed border-gold/70 bg-secondary/40 px-4 py-4 sm:px-7 sm:py-5">
              <p className="break-all font-mono text-2xl font-bold tracking-[0.2em] text-foreground sm:text-3xl">
                {code}
              </p>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Show this code at the counter on your next visit to receive an extra thank-you
              discount. Valid for 2 months.
            </p>
          </>
        ) : null}
      </section>
    </div>
  );
}