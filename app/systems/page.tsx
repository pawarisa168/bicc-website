import { SystemCard } from "@/components/system-card";
import { systems } from "@/data/systems";

export default function SystemsPage() {
  return (
    <main className="bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Online Services
          </p>
          <h1 className="mt-2 text-3xl font-bold text-blue-950">
            ระบบสารสนเทศทั้งหมด
          </h1>
          <p className="mt-3 text-lg leading-8 text-slate-600">
            รวมลิงก์ระบบสารสนเทศและเว็บไซต์บริการภายนอกที่เกี่ยวข้อง
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {systems.map((system) => (
            <SystemCard key={system.href} system={system} />
          ))}
        </div>
      </div>
    </main>
  );
}
