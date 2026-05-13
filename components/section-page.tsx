type SectionPageProps = {
  title: string;
  description: string;
};

export function SectionPage({ title, description }: SectionPageProps) {
  return (
    <main className="mx-auto w-full max-w-7xl bg-white px-4 py-14 sm:px-6 lg:px-8">
      <section className="rounded border border-blue-100 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          BICC
        </p>
        <h1 className="mt-3 text-3xl font-bold text-blue-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
          {description}
        </p>
      </section>
    </main>
  );
}
