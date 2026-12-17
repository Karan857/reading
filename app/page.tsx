import Link from "next/link";

const topics = [
  {
    href: "/security",
    title: "ความรู้เกี่ยวกับระบบเครือข่ายและการรักษาความมั่นคงปลอดภัยทางไซเบอร์",
    tag: "Network & Security",
  },
  {
    href: "/datacenter",
    title: "ความรู้เกี่ยวกับระบบโครงสร้างพื้นฐานและมาตรฐาน Data Center",
    tag: "Infrastructure",
  },
  {
    href: "/clientServer",
    title:
      "ความรู้เกี่ยวกับระบบเครื่องคอมพิวเตอร์แม่ข่ายและเครื่องคอมพิวเตอร์ส่วนบุคคล",
    tag: "Systems",
  },
  {
    href: "/databaseManagement",
    title: "ความรู้เกี่ยวกับระบบสารสนเทศและการจัดการฐานข้อมูล",
    tag: "Database",
  },
  {
    href: "/programing",
    title: "ความรู้เกี่ยวกับการพัฒนาโปรแกรม",
    tag: "Programming",
  },
  {
    href: "/law",
    title: "ความรู้เกี่ยวกับกฎหมายเทคโนโลยีดิจิทัล",
    tag: "Digital Law",
  },
  {
    href: "/ethics", // แนะนำให้แยก route จาก /law เพื่อให้ลิงก์ไม่ซ้ำกัน
    title:
      "ความรู้เกี่ยวกับประมวลจริยธรรมข้าราชการพลเรือน และข้อกำหนดจริยธรรมของสำนักงานปลัด กระทรวงการคลัง และสำนักงานรัฐมนตรี กระทรวงการคลัง พ.ศ. 2566",
    tag: "Ethics & Governance",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/60 px-4 py-12 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 border-b border-slate-200/80 pb-6">
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
            STUDY GUIDE
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Table of Content
          </h1>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            เลือกหัวข้อที่ต้องการอ่านเพื่อเข้าสู่เนื้อหาแต่ละหมวดหมู่
          </p>
        </div>

        {/* Topic List */}
        <ul className="space-y-3.5">
          {topics.map((item, index) => (
            <li key={`${item.href}-${index}`}>
              <Link
                href={item.href}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50/30 hover:shadow-md sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  {/* Number Badge */}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-600 transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Title & Tag */}
                  <div>
                    <p className="text-base leading-relaxed font-medium text-slate-800 transition-colors group-hover:text-blue-700 sm:text-[17px]">
                      {item.title}
                    </p>
                    <span className="mt-1 inline-block text-xs font-medium text-slate-400 group-hover:text-blue-500">
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Arrow Icon */}
                <span
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-600 sm:mt-0"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}