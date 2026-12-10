import Link from "next/link";

// ===== عدّل البيانات من هنا =====
const CLINIC_NAME = "Dr. Q Clinic";
const ABOUT = "نحرص على تقديم الرعاية الصحية المتميزة باستخدام أحدث التقنيات والمعدات الطبية.";

const LINKS = [
  { label: "الرئيسية", href: "/#hero" },
  { label: "المقالات", href: "/#latest" },
  { label: "تواصل معنا", href: "/#contact" },
];

const CONTACT = [
  { label: "الهاتف", value: "01550558769", href: "tel:01550558760", ltr: true },
  { label: "العنوان", value: "8 شارع قناة السويس متفرع من ش سوريا المهندسين امام ابو عمار السوري اعلي كافيه وادي البردي الدور الاول" },
];
// =================================

export default function Footer() {
  return (
    <footer className="bg-topbar text-topbar-foreground">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-3">
        {/* عن العيادة */}
        <div>
          <h2 className="mb-3 text-lg font-bold">{CLINIC_NAME}</h2>
          <p className="text-sm leading-relaxed opacity-80">{ABOUT}</p>
        </div>

        {/* روابط سريعة */}
        <nav aria-label="روابط الفوتر">
          <h2 className="mb-3 text-lg font-bold">روابط سريعة</h2>
          <ul className="space-y-2 text-sm">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="opacity-80 hover:opacity-100">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* التواصل */}
        <div>
          <h2 className="mb-3 text-lg font-bold">تواصل معنا</h2>
          <ul className="space-y-2 text-sm">
            {CONTACT.map((item) => (
              <li key={item.label} className="flex gap-1 opacity-80">
                <span className="font-medium">{item.label}: </span>
                {item.href ? (
                  <a
                    href={item.href}
                    dir={item.ltr ? "ltr" : undefined}
                    className="hover:opacity-100"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-topbar-foreground/20 py-4 text-center text-xs opacity-70">
        جميع الحقوق محفوظة © نجاح راضي
      </div>
    </footer>
  );
}