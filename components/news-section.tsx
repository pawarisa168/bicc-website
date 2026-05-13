import { CalendarDays, ChevronRight, Eye, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { featuredNews, latestNews } from "@/data/news";
import { cn } from "@/lib/utils";

export function NewsSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              BICC News
            </p>
            <h2 className="mt-2 text-3xl font-bold text-blue-950">
              ข่าวประชาสัมพันธ์
            </h2>
          </div>
          <Link
            href="/news"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "hidden sm:inline-flex",
            )}
          >
            ดูข่าวทั้งหมด
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.8fr)]">
          <article className="overflow-hidden rounded-lg border border-blue-100 bg-white shadow-sm">
            <div className="relative aspect-[16/9] overflow-hidden bg-blue-50">
              <Image
                src={featuredNews.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded bg-blue-700 px-3 py-1 text-xs font-semibold text-white">
                {featuredNews.category}
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CalendarDays className="size-4" aria-hidden="true" />
                {featuredNews.date}
              </div>
              <h3 className="mt-3 text-xl font-bold leading-8 text-slate-950">
                {featuredNews.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                {featuredNews.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/news/${featuredNews.slug}`}
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  อ่านต่อ
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="size-4" aria-hidden="true" />
                    {featuredNews.views}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="size-4" aria-hidden="true" />
                    {featuredNews.comments}
                  </span>
                </div>
              </div>
            </div>
          </article>

          <div className="grid gap-4">
            {latestNews.map((item) => (
              <Link
                key={item.title}
                href={`/news/${item.slug}`}
                className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 rounded-lg border border-blue-100 bg-white p-3 shadow-sm transition hover:border-blue-200 hover:shadow-md sm:grid-cols-[150px_minmax(0,1fr)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded bg-blue-50">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 py-1">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-6 text-slate-950 sm:text-base">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {item.date}
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs leading-6 text-slate-600">
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
