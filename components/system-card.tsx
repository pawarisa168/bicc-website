import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import type { systems } from "@/data/systems";

type SystemCardProps = {
  system: (typeof systems)[number];
};

export function SystemCard({ system }: SystemCardProps) {
  const Icon = system.icon;

  return (
    <Link
      href={system.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-full flex-col rounded-xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="grid size-14 place-items-center rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-200 transition group-hover:bg-blue-700">
          <Icon className="size-7" aria-hidden="true" />
        </span>
        <span className="grid size-9 place-items-center rounded-lg bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="text-lg font-bold leading-7 text-slate-950">
          {system.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
          {system.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 group-hover:text-blue-900">
          เข้าใช้งานทันที
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
