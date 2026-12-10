"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSProvider() {
  useEffect(() => {
    AOS.init({
      duration: 550,      // مدة الأنيميشن بالميلي ثانية
      easing: "ease-in-out",
      once: false,         // يشتغل مرة واحدة بس
     mirror: false,  
      offset: 90,         // يبدأ قبل ما العنصر يظهر بـ 80px
    });
  }, []);

  return null;
}