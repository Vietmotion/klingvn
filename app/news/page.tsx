"use client";

import Image from "next/image";
import workflow from "@/img/Comfy Workflow.jpg";
import release from "@/img/klingv4-cover.webp";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { useLanguage } from "@/components/language-provider";

const latestNewsUrl = "https://kling.ai/release-note/release-notes/Kling_4?type=dialog";

export default function NewsPage() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const posts = [
    {
      section: isEn ? "Guides" : "Hướng dẫn",
      category: isEn ? "Kling API · Getting started" : "Kling API · Bắt đầu",
      title: isEn ? "How to integrate Kling API into your product" : "Hướng dẫn tích hợp Kling API vào sản phẩm",
      summary: isEn
        ? "Follow two local workflows in Oniwire and ComfyUI, from API authentication to generating images and videos."
        : "Xem cách kết nối Kling API, tạo ảnh và video qua hai workflow thực tế trên Oniwire và ComfyUI.",
      href: "/news/huong-dan-tich-hop-kling-api/",
      cover: workflow,
      action: isEn ? "Read the guide" : "Đọc hướng dẫn",
      external: false,
    },
    {
      section: isEn ? "Latest update" : "Cập nhật mới nhất",
      category: isEn ? "Kling AI · Product update" : "Kling AI · Cập nhật sản phẩm",
      title: "Kling 4.0",
      summary: isEn
        ? "Read about the Kling 4.0 update and release notes on the official Kling AI website."
        : "Xem thông tin cập nhật và ghi chú phát hành Kling 4.0 trên trang chính thức của Kling AI.",
      href: latestNewsUrl,
      cover: release,
      action: isEn ? "Read the release notes" : "Đọc bài viết",
      external: true,
    },
  ];
  return (
    <Section className="pt-12 sm:pt-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/55">{isEn ? "NEWS" : "TIN TỨC"}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {isEn ? "Kling AI News" : "Tin tức Kling AI"}
        </h1>
        <p className="mt-4 text-base leading-7 text-foreground/75 sm:text-lg">
          {isEn
            ? "The latest updates, new features, and stories from Kling AI."
            : "Cập nhật những thông tin, tính năng mới và bài viết đáng chú ý về Kling AI."}
        </p>
      </div>

      {posts.map((post) => (
        <section key={post.href} className="mt-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/55">{post.section}</h2>
          <article className="mt-4 overflow-hidden rounded-[var(--radius-box)] border border-border bg-surface">
            <Link
              href={post.href}
              target={post.external ? "_blank" : undefined}
              rel={post.external ? "noreferrer" : undefined}
              className="group grid focus-visible:outline-2 focus-visible:-outline-offset-4 lg:grid-cols-[2fr_3fr]"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-[#191919] lg:aspect-auto lg:min-h-84">
                <Image
                  src={post.cover}
                  alt=""
                  fill
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col items-start justify-center p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/55">{post.category}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">{post.title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-6 text-foreground/75 sm:text-base">{post.summary}</p>
                <span className="mt-7 inline-flex h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground group-hover:opacity-90">
                  {post.action}
                  <span className="ml-2" aria-hidden="true">{post.external ? "↗" : "→"}</span>
                </span>
              </div>
            </Link>
          </article>
        </section>
      ))}
    </Section>
  );
}
