"use client";

import {  useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import ContentWrapper from "@/ui/content-wrapper/Content-wrapper";

import {articles} from "@/config/articles";




export default function ArticlePage() {
  const { id } = useParams();

  const article = articles.find(article => article.id == id)


  const [activeImage, setActiveImage] = useState(0);



  const images = article.imgSrc || [];

  return (
    <ContentWrapper>
      <article className="mx-auto max-w-3xl">
        <Link
          href="/articles"
          className="mb-6 inline-block text-sm font-medium text-primary hover:underline"
        >
          → جميع المقالات
        </Link>

        {article.category && (
          <span className="mb-3 block w-fit rounded-full bg-surface px-3 py-1 text-xs font-medium text-primary">
            {categoryLabel(article.category)}
          </span>
        )}

        <h1 className="mb-5 text-3xl font-bold leading-snug text-foreground  sm:text-4xl">
          {article.title}
        </h1>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3">


          </div>


        </div>

        {images.length > 0 && (
          <div className="mb-8 space-y-3">
            <div className="aspect-video overflow-hidden rounded-2xl border border-border bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[activeImage]}
                alt=""
                className="h-full w-full object-center object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`عرض الصورة ${i + 1}`}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition ${
                      i === activeImage
                        ? "border-primary"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="whitespace-pre-line text-lg leading-9 text-foreground ">
          {article.description}
        </div>
      </article>

    </ContentWrapper>
  );
}