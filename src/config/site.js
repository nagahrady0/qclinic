export const SITE = {
  name: "Dr. Q Clinic",
  tagline: "لرعاية الأسنان",
  phone: "01550558769",
  // الصيغة الدولية: 20 + الرقم من غير الصفر
  whatsappNumber: "201550558769",
  whatsappMessage: "مرحباً، أريد حجز موعد في العيادة",
};

export const siteUrl = "https://q-clinic.vercel.app/";

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  SITE.whatsappMessage
)}`;
