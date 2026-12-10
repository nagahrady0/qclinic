import ContentWrapper from "@/ui/content-wrapper/Content-wrapper";
import Heading from "@/ui/heading/heading";
import Reveal from "@/ui/reval/Reveal";

import { Phone } from "lucide-react";
import { FaWhatsapp, FaTelegramPlane, FaFacebookF, FaInstagram } from "react-icons/fa";
import { SiSnapchat, SiTiktok } from "react-icons/si";
import { FiMapPin, FiLink } from "react-icons/fi";

// ====== غيّر الأرقام والروابط دي ======
const PHONE = "01550558769";
const WA_NUMBER = "201550558769"; // صيغة دولية بدون + وبدون 0
const WA_MESSAGE = "السلام عليكم، عايز أحجز موعد في Dr. Q Clinic";
const MAP_URL = "https://maps.app.goo.gl/UV3tESQJwspWdXAo7";

const SOCIALS = [
  { label: "فيسبوك", icon: FaFacebookF, href: "https://www.facebook.com/profile.php?id=61586533534728" },
  { label: "انستجرام", icon: FaInstagram, href: "https://www.instagram.com/dr.qdental" },
  { label: "سناب شات", icon: SiSnapchat, href: "https://www.snapchat.com/add/drqdentalclinic" },
  { label: "تيك توك", icon: SiTiktok, href: "https://www.tiktok.com/@dr...q.clinic" },
  { label: "تليجرام", icon: FaTelegramPlane, href: `https://t.me/+${WA_NUMBER}` },
  { label: "جوجل درايف", icon: FiLink, href: "https://share.google/fkmCsH3DxQONzjch3" },
  // فعّلهم لما يبقى عندك الروابط الحقيقية:
  // { label: "يوتيوب", icon: FaYoutube, href: "https://youtube.com/@your-channel" },
  // { label: "جيميل", icon: SiGmail, href: "mailto:clinic@gmail.com" },
];
// =====================================

const ACTIONS = [
  {
    label: "احجز على واتساب",
    icon: FaWhatsapp,
    href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`,
    external: true,
    primary: true,
  },
  {
    label: "اتصل الآن",
    icon: Phone,
    href: `tel:${PHONE}`,
  },
  {
    label: "اللوكيشن",
    icon: FiMapPin,
    href: MAP_URL,
    external: true,
  },
];

export default function Contact() {
  return (
    <ContentWrapper id="contact">
      <Reveal animation="fade-up">
        <Heading>تواصل معنا</Heading>
      </Reveal>

      <div className="mx-auto max-w-3xl px-4 text-center">
        <Reveal animation="fade-up" delay={50}>
          <p className="mb-8 text-muted sm:text-lg">
            احنا موجودين في أي وقت، اختار الطريقة اللي تريحك.
          </p>
        </Reveal>

        {/* أزرار الحجز السريع */}
        <div className="mb-4 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          {ACTIONS.map(({ label, icon: Icon, href, external, primary }, i) => (
            <Reveal key={label} animation="zoom-in" delay={80 + i * 60} className="flex sm:flex-1">
              <a
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition hover:-translate-y-0.5 ${
                  primary
                    ? "bg-primary text-primary-foreground shadow-md hover:shadow-lg"
                    : "border border-border bg-surface text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </a>
            </Reveal>
          ))}
        </div>

        {/* الرقم */}
        <Reveal animation="fade-up" delay={200}>
          <p className="mb-10 text-sm text-muted">
            أو كلمنا على{" "}
            <a
              href={`tel:${PHONE}`}
              dir="ltr"
              className="inline-block font-semibold text-foreground hover:text-primary"
            >
              {PHONE}
            </a>
          </p>
        </Reveal>

        {/* السوشيال */}
        <Reveal animation="fade-up" delay={250}>
          <h3 className="mb-5 text-base font-bold text-foreground">تابعنا على</h3>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {SOCIALS.map(({ label, icon: Icon, href }, i) => (
            <Reveal key={label} animation="fade-up" delay={280 + i * 50} className="flex">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col items-center gap-2.5 rounded-2xl border border-border bg-surface p-4 transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-foreground">{label}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </ContentWrapper>
  );
}