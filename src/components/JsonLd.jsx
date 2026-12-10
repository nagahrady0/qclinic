import {siteUrl} from "@/config/site";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Dr. Q Clinic",
    alternateName: "عيادة دكتور كيو",
    url: siteUrl,
    image: `${siteUrl}/logo.png`,
    telephone: "+01550558769", // غيّره
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "8 شارع قناة السويس متفرع من ش سوريا المهندسين امام ابو عمار السوري اعلي كافيه وادي البردي الدور الاول" ,
      addressLocality: "المهندسين",
      addressRegion: "الجيزة",
      addressCountry: "EG",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "16:00", 
        closes: "22:00", 
      },
    ],
    employee: [
      {
        "@type": "Person",
        name: "د. عبدالقوي محمد القياتي",
        jobTitle: "طبيب أسنان",
        alumniOf: "كلية طب الأسنان - جامعة الأزهر",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}