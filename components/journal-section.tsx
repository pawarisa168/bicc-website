import { ArrowUpRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { journals } from "@/data/journals";

export function JournalSection() {
  return (
    <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Monthly Journal
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            วารสารข่าว
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            รวบรวมวารสารประชาสัมพันธ์รายเดือนในรูปแบบเล่มออนไลน์
            สามารถกดเพื่อเปิดอ่านฉบับเต็มได้
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {journals.map((journal) => (
            <Link
              key={journal.month}
              href={`/news/journals/${journal.slug}`}
              className="group block rounded-xl border border-blue-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="relative mx-auto aspect-[1/1.414] w-full max-w-[360px] overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-slate-200">
                <Image
                  src={journal.image}
                  alt={journal.title}
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-blue-950/65 to-transparent" />
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {journal.month}
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-7 text-slate-950">
                    {journal.title}
                  </h3>
                </div>
                <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
