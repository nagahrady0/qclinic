"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";



export default function ArticleCard({ article }) {
  const router = useRouter();



  const cover = article.imgSrc?.[0];
  const href = `/articles/${article.id}`;




  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:border-primary">
        <Link href={href} className="block aspect-video w-full bg-background">
          {cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} alt="" className="h-52 w-full object-cover" />
          )}
        </Link>

        <div className="flex flex-1 flex-col gap-2 p-4">


          <h3 className="line-clamp-1 text-lg font-bold text-foreground transition group-hover:text-primary">
            <Link href={href} className="break-all">{article.title}</Link>
          </h3>

          <p className="line-clamp-3 text-sm text-muted break-all">{article.description}</p>


          <Link
            href={href}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition hover:opacity-90"
          >
            قراءة المزيد
            <span aria-hidden="true">←</span>
          </Link>


        </div>
      </article>

    </>
  );
}