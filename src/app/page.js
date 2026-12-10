"use client";

import { useEffect, useState } from "react";

import Hero from '@/sections/hero/Hero';
import Contact from "@/sections/contact/Contact";
import Latestarticles from "@/sections/latest-articles/Latestarticles";
import WhoUs from '@/sections/who-us/whoUs';
import BeforeAfterSection from "@/sections/before-after/BeforeAfterSection";

import Loader from "@/components/loader/loader";

export default function HomePage() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (document.readyState === "complete") {
      setLoading(false);
    } else {
      const handleLoad = () => {
        setLoading(false);
      };

      window.addEventListener("load", handleLoad);

      return () => {
        window.removeEventListener("load", handleLoad);
      };
    }
  }, []);

  return loading ? (
  <Loader />
) :(
  <>
        <Hero />
        <WhoUs />
        <BeforeAfterSection />
        <Latestarticles />        
        <Contact />
    
</>
  );
}
