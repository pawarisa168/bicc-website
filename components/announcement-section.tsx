import { BriefcaseBusiness, CalendarDays, FileText, Gavel } from "lucide-react";
import Link from "next/link";

const jobAnnouncements = [
  {
    title: "ประกาศรับสมัครลูกจ้างชั่วคราว ตำแหน่งเจ้าหน้าที่งานทะเบียน",
    date: "22 พฤษภาคม 2568",
    type: "รับสมัครงาน",
  },
  {
    title: "รับสมัครครูพิเศษสอน สาขาวิชาช่างไฟฟ้ากำลัง",
    date: "18 พฤษภาคม 2568",
    type: "รับสมัครงาน",
  },
  {
    title: "ประกาศรายชื่อผู้มีสิทธิ์เข้ารับการคัดเลือกบุคลากร",
    date: "12 พฤษภาคม 2568",
    type: "ประกาศผล",
  },
];

const procurementAnnouncements = [
  {
    title: "ประกาศประกวดราคาจัดซื้อครุภัณฑ์ห้องปฏิบัติการคอมพิวเตอร์",
    date: "21 พฤษภาคม 2568",
    type: "ประกวดราคา",
  },
  {
    title: "ประกาศผู้ชนะการเสนอราคาจ้างปรับปรุงอาคารเรียน",
    date: "16 พฤษภาคม 2568",
    type: "ผู้ชนะเสนอราคา",
  },
  {
    title: "ร่างขอบเขตงานจัดซื้อวัสดุฝึกประจำภาคเรียน",
    date: "9 พฤษภาคม 2568",
    type: "ร่าง TOR",
  },
];

function AnnouncementList({
  title,
  description,
  icon: Icon,
  items,
}: {
  title: string;
  description: string;
  icon: typeof BriefcaseBusiness;
  items: typeof jobAnnouncements;
}) {
  return (
    <section className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-2xl font-bold text-blue-950">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-6 divide-y divide-blue-50">
        {items.map((item) => (
          <Link
            key={item.title}
            href="/news"
            className="group block py-4 transition first:pt-0 last:pb-0"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <CalendarDays className="size-4" aria-hidden="true" />
                {item.date}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                {item.type}
              </span>
            </div>
            <h3 className="mt-3 line-clamp-2 font-semibold leading-7 text-slate-950 transition group-hover:text-blue-700">
              {item.title}
            </h3>
          </Link>
        ))}
      </div>

      <Link
        href="/news"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
      >
        <FileText className="size-4" aria-hidden="true" />
        ดูประกาศทั้งหมด
      </Link>
    </section>
  );
}

export function AnnouncementSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Announcements
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            ข่าวประกาศ
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <AnnouncementList
            title="ข่าวรับสมัครงาน"
            description="ประกาศรับสมัครบุคลากร ครูพิเศษสอน และผลการคัดเลือก"
            icon={BriefcaseBusiness}
            items={jobAnnouncements}
          />
          <AnnouncementList
            title="ข่าวประกวดราคา"
            description="ประกาศจัดซื้อจัดจ้าง ร่าง TOR และผลผู้ชนะการเสนอราคา"
            icon={Gavel}
            items={procurementAnnouncements}
          />
        </div>
      </div>
    </section>
  );
}
