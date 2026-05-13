import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SystemCard } from "@/components/system-card";
import { systems } from "@/data/systems";
import { cn } from "@/lib/utils";

const previewSystems = systems.slice(0, 4);

export function InformationSystemsSection() {
  return (
    <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            E-Service
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            บริการออนไลน์
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            ช่องทางเข้าใช้งานระบบสำคัญและเว็บไซต์บริการภายนอก
            เพื่อความสะดวกรวดเร็วในการทำงานและการติดตามข้อมูล
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {previewSystems.map((system) => (
            <SystemCard key={system.href} system={system} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/systems"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            เว็บไซต์อื่น ๆ เพิ่มเติม
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
