import "./globals.css";
import ThemeProvider from "@/providers/ThemeProvider";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import localFont from "next/font/local";
import AOSProvider from "@/providers/AOSProvider";
import JsonLd from "@/components/JsonLd";
import {siteUrl} from "@/config/site";

const cairo = localFont({
  src: "../fonts/Cairo.ttf",
  weight: "200 900",
  display: "swap",
});


export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dr. Q Clinic | عيادة أسنان بالمهندسين",
    template: "%s | Dr. Q Clinic",
  },
  description:
    "عيادة Dr. Q Clinic بالمهندسين: فحص دقيق وخطة علاج واضحة بإشراف د. عبدالقوي القياتي. كشف، حشو، تقويم، زراعة وتجميل أسنان. احجز موعدك الآن.",
  keywords: [
    "عيادة أسنان بالمهندسين",
    "دكتور أسنان المهندسين",
    "تقويم أسنان المهندسين",
    "زراعة أسنان",
    "تجميل أسنان",
    "Dr. Q Clinic",
  "دكتور عبدالقوي محمد القياتي"
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dr. Q Clinic | عيادة أسنان بالمهندسين",
    description:
      "فحص دقيق وخطة علاج واضحة بإشراف نخبة من أطباء الأسنان بالمهندسين.",
    url: "/",
    siteName: "Dr. Q Clinic",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Dr. Q Clinic - عيادة أسنان بالمهندسين",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Q Clinic | عيادة أسنان بالمهندسين",
    description: "فحص دقيق وخطة علاج واضحة بإشراف دكتور عبدالقوي القياتي.",
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "i-xPsKLIMHewIeYku54-cojkMuZxFjbTtDqz72AyGfU",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.className} font-sans antialiased`}>
        <JsonLd />
        <ThemeProvider>
          <AOSProvider />
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
