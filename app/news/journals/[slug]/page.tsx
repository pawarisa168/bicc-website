import { ArrowLeft, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { getJournalBySlug, journals } from "@/data/journals";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return journals.map((journal) => ({
    slug: journal.slug,
  }));
}

export default async function JournalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const journal = getJournalBySlug(slug);

  if (!journal) {
    notFound();
  }

  return (
    <main className="bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          กลับหน้าแรก
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,420px)_1fr]">
          <div className="relative mx-auto aspect-[1/1.414] w-full max-w-[420px] overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-blue-100">
            <Image
              src={journal.image}
              alt={journal.title}
              fill
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover"
              priority
            />
          </div>

          <section className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              วารสารข่าว
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-blue-950 sm:text-5xl">
              {journal.title}
            </h1>
            <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays className="size-4" aria-hidden="true" />
              {journal.month}
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {journal.description}
            </p>
            <div className="mt-8 rounded-lg border border-blue-100 bg-blue-50 p-5 text-sm leading-7 text-blue-950">
              พื้นที่นี้เตรียมไว้สำหรับฝังลิงก์วารสารฉบับเต็ม เช่น PDF,
              Flipbook หรือระบบอ่านเล่มออนไลน์ของแต่ละเดือน
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
