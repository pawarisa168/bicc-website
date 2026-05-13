import { ArrowLeft, CalendarDays, MessageCircle, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { getNewsBySlug, newsPosts } from "@/data/news";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return newsPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getNewsBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="bg-white px-4 py-12 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-5xl">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          กลับหน้าแรก
        </Link>

        <div className="mt-8">
          <span className="rounded bg-blue-700 px-3 py-1 text-xs font-semibold text-white">
            {post.category}
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-blue-950 sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden="true" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <Eye className="size-4" aria-hidden="true" />
              {post.views}
            </span>
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="size-4" aria-hidden="true" />
              {post.comments}
            </span>
          </div>
        </div>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-blue-50 shadow-sm ring-1 ring-blue-100">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="prose prose-slate mt-8 max-w-none text-lg leading-8 text-slate-700">
          <p>{post.content}</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            potenti. Praesent vitae sapien sed arcu faucibus consequat. Morbi
            posuere, nibh non dignissim pulvinar, arcu erat posuere lorem, vitae
            volutpat sem velit nec erat.
          </p>
        </div>
      </article>
    </main>
  );
}
