import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "หน้าแรก", href: "/" },
  { label: "เกี่ยวกับวิทยาลัย", href: "/about" },
  { label: "การรับสมัคร", href: "/admissions" },
  { label: "ระบบการศึกษา", href: "/education" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "ดาวน์โหลด", href: "/downloads" },
  { label: "ติดต่อเรา", href: "/contact" },
  { label: "ITA", href: "/ita" },
  { label: "BMS", href: "/bms" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/bicc-logo.jpg"
            alt="ตราวิทยาลัยการอาชีพบางปะกง"
            width={56}
            height={56}
            priority
            className="size-12 shrink-0 rounded-full border border-blue-100 bg-white object-contain"
          />
          <span className="min-w-0">
            <span className="block truncate text-base font-semibold leading-6 text-blue-950">
              วิทยาลัยการอาชีพบางปะกง
            </span>
            <span className="block truncate text-xs text-blue-700">
              Bangpakong Industrial and Community Education College
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <details className="group relative lg:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded border border-blue-100 bg-white text-blue-800 transition hover:bg-blue-50 [&::-webkit-details-marker]:hidden">
            <span className="sr-only">เปิดเมนู</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </span>
          </summary>
          <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded border border-blue-100 bg-white shadow-lg">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block border-b border-blue-50 px-4 py-3 text-sm font-medium text-slate-700 last:border-b-0 hover:bg-blue-50 hover:text-blue-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </details>
      </nav>
    </header>
  );
}
