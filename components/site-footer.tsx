import { ExternalLink, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const address =
  "เลขที่ 41 หมู่ 3 ถนน กรุงเทพ - ชลบุรี สายใหม่ ตำบลบางสมัคร อำเภอบางปะกง ฉะเชิงเทรา 24130";
const facebookUrl =
  "https://www.facebook.com/people/%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%8A%E0%B8%B2%E0%B8%AA%E0%B8%B1%E0%B8%A1%E0%B8%9E%E0%B8%B1%E0%B8%99%E0%B8%98%E0%B9%8C-%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AD%E0%B8%B2%E0%B8%8A%E0%B8%B5%E0%B8%9E%E0%B8%9A%E0%B8%B2%E0%B8%87%E0%B8%9B%E0%B8%B0%E0%B8%81%E0%B8%87/61583326726582/?ref=embed_page#";

export function SiteFooter() {
  return (
    <footer className="border-t border-blue-100 bg-linear-to-b from-blue-50 to-white text-slate-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)_420px] lg:px-8">
        <section className="flex justify-center lg:justify-start">
          <Image
            src="/bicc-logo.jpg"
            alt="ตราวิทยาลัยการอาชีพบางปะกง"
            width={112}
            height={112}
            className="size-28 rounded-full border border-blue-100 bg-white object-contain shadow-sm"
          />
        </section>

        <section>
          <h2 className="text-3xl font-bold leading-tight text-slate-800">
            วิทยาลัยการอาชีพบางปะกง
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-slate-600">
            สร้างคนดี มีทักษะ ได้คุณภาพ สู่การประกอบอาชีพอย่างมั่นคง
          </p>

          <div className="mt-6 flex gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-slate-500" />
            <p className="max-w-2xl leading-7 text-slate-700">{address}</p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm transition hover:border-blue-300 hover:bg-blue-50"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Facebook วิทยาลัย
            </Link>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-slate-800">
            แผนที่วิทยาลัย
          </h2>
          <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
            <iframe
              title="แผนที่วิทยาลัยการอาชีพบางปะกง"
              src="https://www.google.com/maps?q=Bangpakong%20Industrial%20and%20Community%20Education%20College&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            เปิดดูเส้นทางและตำแหน่งที่ตั้งผ่าน Google Maps
          </p>
        </section>
      </div>

      <div className="border-t border-blue-100 bg-white/70 px-4 py-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
        ออกแบบและพัฒนาโดย{" "}
        <span className="font-semibold text-slate-700">
          รัญชนา จิตรมิตร และทีมงาน
        </span>
      </div>
    </footer>
  );
}
