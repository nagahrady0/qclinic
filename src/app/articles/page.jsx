"use client";

import { useEffect, useState } from "react";
import ContentWrapper from "@/ui/content-wrapper/Content-wrapper";
import Heading from "@/ui/heading/heading"
import ArticleCard from "@/ui/article-card/ArticleCard";

import { articles } from "@/config/articles";

const PAGE_SIZE = 4;

function CardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-border bg-surface">
      <div className="aspect-video bg-background" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-1/3 rounded bg-background" />
        <div className="h-5 w-3/4 rounded bg-background" />
        <div className="h-4 w-full rounded bg-background" />
      </div>
    </div>
  );
}

export default function ArticlesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(PAGE_SIZE);

  let indexOfLastItem = currentPage * itemsPerPage;
  let indexOfFirstItem = indexOfLastItem - itemsPerPage;
  
  /*
    const [category , setCategory] = useState("all")
    let filterdArticles = articles.filter((article)=> category == "all" || article.category == category);
    totalPages = Math.ceil(filterdArticles / itemsPerPage);
    let renderedProjects = filterdArticles.slice(indexOfFirstItem, indexOfLastItem);

  */
  

  let renderedProjects = articles.slice(indexOfFirstItem, indexOfLastItem);

  let totalPages = Math.ceil(articles.length / itemsPerPage);

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber); // Ensure both page and currentPage are updated
  };


  return (
    <ContentWrapper>
      <div className="mb-6">
        <Heading>جميع المقالات</Heading>
      </div>

      <>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {renderedProjects.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="ترقيم الصفحات"
            className="mt-8 flex items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage <= 1}
              className="rounded-full border border-border bg-surface px-5 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:text-foreground"
            >
              السابق
            </button>

            <span className="text-sm text-muted">
              صفحة {currentPage} من {totalPages}
            </span>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="rounded-full border border-border bg-surface px-5 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:text-foreground"
            >
              التالي
            </button>
          </nav>
        )}

      </>
    </ContentWrapper>
  );
}
