import Image from "next/image";

const departments = [
  {
    name: "ช่างยนต์",
    description: "งานเครื่องยนต์ ระบบส่งกำลัง และเทคโนโลยียานยนต์",
    image: "/departments/automotive.png",
  },
  {
    name: "ช่างไฟฟ้า",
    description: "ระบบไฟฟ้ากำลัง งานติดตั้ง และการควบคุมไฟฟ้า",
    image: "/departments/electrical.png",
  },
  {
    name: "เมคคาทรอนิกส์",
    description: "ระบบอัตโนมัติ กลไก ไฟฟ้า และการควบคุม",
    image: "/departments/mechatronics.png",
  },
  {
    name: "เทคนิคพื้นฐาน",
    description: "ทักษะพื้นฐานงานช่างและกระบวนการผลิต",
    image: "https://placehold.co/900x600.jpg?text=Basic+Technical",
  },
  {
    name: "การบัญชี",
    description: "บัญชี การเงิน เอกสารธุรกิจ และระบบสารสนเทศบัญชี",
    image: "https://placehold.co/900x600.jpg?text=Accounting",
  },
  {
    name: "เทคโนโลยีธุรกิจดิจิทัล",
    description: "ระบบคอมพิวเตอร์ ธุรกิจดิจิทัล และสื่อสารข้อมูล",
    image: "/departments/digital-business.png",
  },
  {
    name: "ธุรกิจค้าปลีก / การจัดการ",
    description: "การขาย การบริการลูกค้า การจัดการ และธุรกิจสมัยใหม่",
    image: "https://placehold.co/900x600.jpg?text=Retail+Management",
  },
  {
    name: "สามัญสัมพันธ์",
    description: "กลุ่มวิชาพื้นฐาน ภาษา สังคม วิทยาศาสตร์ และคณิตศาสตร์",
    image: "https://placehold.co/900x600.jpg?text=General+Education",
  },
];

export function DepartmentSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Departments
          </p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">สาขาวิชา</h2>
          <p className="mt-3 leading-7 text-slate-600">
            หลักสูตรและกลุ่มสาขาวิชาที่เปิดสอน
            เพื่อเตรียมผู้เรียนเข้าสู่อาชีพและการศึกษาต่อ
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((department) => (
            <article
              key={department.name}
              className="group relative min-h-64 overflow-hidden rounded-xl bg-slate-900 shadow-sm"
            >
              <Image
                src={department.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="scale-105 object-cover blur-[2px] brightness-60 transition duration-700 group-hover:scale-110 group-hover:blur-0 group-hover:brightness-75"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/40 to-slate-950/10" />
              <div className="relative flex min-h-64 flex-col items-center justify-center p-6 text-center text-white">
                <div>
                  <h3 className="text-2xl font-bold leading-8">
                    {department.name}
                  </h3>
                  <p className="mt-3 translate-y-2 text-sm leading-7 text-white/85 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {department.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
