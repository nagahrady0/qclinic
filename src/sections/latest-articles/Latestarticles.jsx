"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AOS from "aos";
import ContentWrapper from "@/ui/content-wrapper/Content-wrapper";
import Heading from "@/ui/heading/heading";
import ArticleCard from "@/ui/article-card/ArticleCard";
import Reveal from "@/ui/reval/Reveal";

import {articles} from "@/config/articles";

// نفس العرض للكروت والـ skeleton عشان التوسيط يشتغل صح
// موبايل: كارت في الصف | sm: اتنين | lg: تلاتة
const itemClassName =
  "w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4rem)/4)]";

function CardSkeleton() {
  return (
    <div
      className={`${itemClassName} animate-pulse overflow-hidden rounded-xl border border-border bg-surface`}
    >
      <div className="aspect-video bg-background" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-1/3 rounded bg-background" />
        <div className="h-5 w-3/4 rounded bg-background" />
        <div className="h-4 w-full rounded bg-background" />
      </div>
    </div>
  );
}

export default function LatestArticlesSection() {




  return (
    <ContentWrapper id="latest">
      <Reveal animation="fade-up" className="mb-6">
        <Heading>احدث المقالات</Heading>
      </Reveal>
        <>
          <div className="flex flex-wrap  gap-4">
            {articles.map((article, i) => {
              

           return article.id <= 4 &&(
              <Reveal
                key={article.id}
                animation="zoom-in"
                delay={i * 120}
                className={`${itemClassName} flex [&>article]:w-full`}
              >
                <ArticleCard article={article} />
              </Reveal>
            ) 




            })}
          </div>

          <Reveal animation="fade-up" className="mt-8 flex justify-center">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
            >
              عرض جميع المقالات
            </Link>
          </Reveal>
        </>
    
    </ContentWrapper>
  );
}