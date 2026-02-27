import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <section className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">{eyebrow}</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{title}</h1>
            <p className="text-base leading-7 text-text-secondary sm:text-lg">{description}</p>
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="text-sm leading-6 text-text-secondary">
                This page is currently being finalized. Check back soon for full documentation and implementation
                details.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
