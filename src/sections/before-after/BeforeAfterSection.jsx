"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import AOS from "aos";
import ContentWrapper from "@/ui/content-wrapper/Content-wrapper";
import Heading from "@/ui/heading/heading";
import Reveal from "@/ui/reval/Reveal";
// عدّل المسار ده حسب مكان ملف الصور عندك
import { images as patientImages } from "@/config/patient-images";

// كل عنصر في المصفوفة ممكن يكون:
//   - نص (مسار الصورة) مثل "/patient/1.jpg"
//   - أو object: { src, title?, description? }
const normalize = (item) =>
  typeof item === "string" ? { src: item } : item;

// الـ gap هنا gap-4 (1rem)، لو غيّرته عدّل الأرقام جوه الـ calc
const itemClassName =
  "w-[calc((100%-1rem)/1)] sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-3rem)/4)]";

const PAGE_SIZE = 4;

export default function BeforeAfterSection({
  images = patientImages,
  title = "نتائج حقيقية",
  subtitle = "صور من حالات اتعالجت في العيادة، قبل العلاج وبعده.",
}) {
  const items = images.map(normalize).filter((item) => item?.src);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [activeIndex, setActiveIndex] = useState(null);

  const total = items.length;

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );

  // Escape للقفل، والأسهم للتنقل (الصفحة RTL: يسار = التالي، يمين = السابق)
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") next();
      else if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, next, prev]);

  // لما كروت جديدة تتضاف، AOS يحسب مكانها
  useEffect(() => {
    AOS.refresh();
  }, [visible]);

  if (total === 0) return null;

  const active = activeIndex !== null ? items[activeIndex] : null;
  const shown = items.slice(0, visible);
  const hasMore = visible < total;

  return (
    <ContentWrapper id="before-after">
      <Reveal animation="fade-up" className="mb-2">
        <Heading>{title}</Heading>
      </Reveal>
      {subtitle && (
        <Reveal animation="fade-up" delay={100}>
          <p className="mb-8 text-center text-sm text-muted">{subtitle}</p>
        </Reveal>
      )}

      <div className="flex flex-wrap justify-start gap-4">
        {shown.map((item, i) => (
          <Reveal
            key={item.src}
            animation="zoom-in"
            delay={(i % PAGE_SIZE) * 120}
            className={`${itemClassName} flex`}
          >
            <figure className="flex w-full flex-col overflow-hidden rounded-lg border border-border bg-surface/95 backdrop-blur">
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label="تكبير الصورة"
                className="block w-full cursor-zoom-in"
              >
                <Image
                  src={item.src}
                  alt={
                    item.title
                      ? `${item.title} - قبل وبعد`
                      : `حالة ${i + 1} - قبل وبعد`
                  }
                  width={1024}
                  height={1280}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="h-auto w-full"
                />
              </button>

              {(item.title || item.description) && (
                <figcaption className="flex flex-col gap-0.5 p-3">
                  {item.title && (
                    <h3 className="text-sm font-bold text-foreground">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="text-xs leading-relaxed text-muted">
                      {item.description}
                    </p>
                  )}
                </figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>

      {hasMore && (
        <Reveal animation="fade-up" className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
          >
            عرض المزيد
          </button>
        </Reveal>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <button
            type="button"
            onClick={close}
            aria-label="إغلاق"
            className="absolute top-4 inset-e-4  z-10 rounded-full bg-white/10 px-3 py-1 text-xl text-white transition hover:bg-white/20"
          >
            ×
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="الصورة السابقة"
                className="absolute inset-s-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white transition hover:bg-white/20"
              >
                ›
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="الصورة التالية"
                className="absolute inset-e-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 text-2xl text-white transition hover:bg-white/20"
              >
                ‹
              </button>
            </>
          )}

          <Image
            key={active.src}
            src={active.src}
            alt={active.title || "قبل وبعد"}
            width={1024}
            height={1280}
            className="max-h-full w-auto rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </ContentWrapper>
  );
}