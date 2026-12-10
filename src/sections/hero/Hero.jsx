"use client"
import ContentWrapper from "@/ui/content-wrapper/Content-wrapper";
import BookButton from "@/ui/BookButton";
import Reveal from "@/ui/reval/Reveal";
import Link from "next/link"
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <div className="h-screen w-screen absolute top-0 left-0  flex justify-center items-center"
          style={{
        backgroundImage: `url('/bg.JPG')`,
        backgroundBlendMode: "multiply",
        backdropFilter: `saturate(180%) blur(20px)`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
        
    >
      <div className=" relative top-0 left-0 h-screen w-screen bg-op"
      style={{
      }}
      >
      <ContentWrapper  className="relative h-screen flex justify-center items-center" id="hero">
        <h1 className="text-2xl lg:text-6xl sm:text-4xl font-bold text-white">
          <TypeAnimation
            sequence={[
              "ابتسامتك تستحق عناية استثنائية",
              2000,
              "",
              500,
            ]}
            wrapper="span"
            speed={15}
            deletionSpeed={30}
            repeat={Infinity}
          />
        </h1>

        <Reveal animation="fade-up" delay={100} className="md:w-7/12">
          <p className="text-[length: 15px]   text-center leading-8 text-white">
            في عيادة Dr. Q clinic بالمهندسين نفحص حالتك ونشرح لك خطة العلاج بوضوح ثم نبدأ بدقة وراحة باشراف د.عبدالقوي القياتي
          </p>
        </Reveal>

        <Reveal animation="fade-up" delay={200}>
          <div className="flex gap-2.5">
            <BookButton className="inline-flex"/>
            <Link
              href="/#before-after"
              className="items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary md:inline-flex"
            >
              شاهد النتائج
            </Link>
          </div>
        </Reveal>
      </ContentWrapper>
      </div>
    </div>
  )
}