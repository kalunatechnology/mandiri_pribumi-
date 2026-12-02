"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { GalleryItem } from "@/lib/types";
import { useContactModal } from "@/components/ContactModal";

export default function GalleryDetailClient({
  item,
  backHref = "/gallery",
  backLabel = "Back to Gallery",
}: {
  item: GalleryItem;
  backHref?: string;
  backLabel?: string;
}) {
  const { openModal } = useContactModal();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [tIdx, setTIdx] = useState(0);

  const testimonials = item.testimonials.length > 0 ? item.testimonials : [
    {
      quote:
        "Mandiri Pribumi helped our group have a blissful and well-organized trip. Thanks for the pleasant service!",
      author: "Yanuar Sulaiman",
      role: "Director, PT. Mayora Tbk",
    },
  ];

  const currentTestimonial = testimonials[tIdx % testimonials.length];
  const imgs = item.galleryImages.length >= 4
    ? item.galleryImages
    : [item.image, "/images/gallery-rafting.webp", "/images/hero-bus.webp", "/images/campfire-top.webp"];

  const handleConsult = () => {
    openModal(item.title, item.tripLabel);
  };

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-6 md:px-12 lg:px-16">
        {/* BACK BUTTON */}
        <div className="mb-5">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#E0E0E0] bg-white px-5 py-2 text-[13px] font-medium text-[#222222] shadow-xs transition-all duration-200 hover:-translate-x-0.5 hover:border-[#111111] hover:text-[#111111]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            {backLabel}
          </Link>
        </div>

        {/* 1. HERO BANNER WITH FLOATING INFO CARD */}
        <div className="relative h-[420px] w-full overflow-hidden rounded-[28px] shadow-md md:h-[490px]">
          <Image
            src={item.heroImage}
            alt={item.title}
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

          {/* Floating White Info Bar */}
          <div className="absolute inset-x-4 bottom-5 rounded-[22px] bg-white px-6 py-5 shadow-xl md:inset-x-10 md:bottom-8 md:px-10 md:py-6">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-hand text-[34px] font-normal leading-none text-[#111111] md:text-[44px]">
                  {item.tripLabel}
                </span>
                <span className="text-[34px] font-semibold leading-none tracking-tight text-[#FE4445] md:text-[44px]">
                  {item.title}
                </span>
              </div>

              <div className="hidden h-12 w-px bg-[#E5E5E5] lg:block" />

              <div className="grid grid-cols-1 gap-x-8 gap-y-2.5 text-[14px] text-[#222222] sm:grid-cols-2">
                <div className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-[#333333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <span>{item.duration}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 shrink-0 text-[#333333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="14" rx="3" />
                    <path d="M3 12h18M7 18v2M17 18v2" />
                  </svg>
                  <span>{item.transport}</span>
                </div>
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <svg className="h-4 w-4 shrink-0 text-[#333333]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 7v11M3 14h18v4M21 14v-3a2 2 0 0 0-2-2h-7v5" />
                  </svg>
                  <span>{item.accommodation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. BENTO GALLERY GRID */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <button
            type="button"
            onClick={() => setLightboxSrc(imgs[0])}
            className="group relative h-[380px] cursor-pointer overflow-hidden rounded-[24px] lg:col-span-5 lg:h-[580px]"
          >
            <Image
              src={imgs[0]}
              alt={`${item.title} photo 1`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </button>

          <div className="grid grid-cols-1 gap-5 lg:col-span-7">
            <button
              type="button"
              onClick={() => setLightboxSrc(imgs[1])}
              className="group relative h-[260px] cursor-pointer overflow-hidden rounded-[24px] lg:h-[280px]"
            >
              <Image
                src={imgs[1]}
                alt={`${item.title} photo 2`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setLightboxSrc(imgs[2])}
                className="group relative h-[240px] cursor-pointer overflow-hidden rounded-[24px] lg:h-[280px]"
              >
                <Image
                  src={imgs[2]}
                  alt={`${item.title} photo 3`}
                  fill
                  sizes="(max-width: 640px) 100vw, 29vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <button
                type="button"
                onClick={() => setLightboxSrc(imgs[3])}
                className="group relative h-[240px] cursor-pointer overflow-hidden rounded-[24px] lg:h-[280px]"
              >
                <Image
                  src={imgs[3]}
                  alt={`${item.title} photo 4`}
                  fill
                  sizes="(max-width: 640px) 100vw, 29vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </div>
          </div>
        </div>

        {/* 3. PRICE & CONSULTATION CTA ROW */}
        <div className="mt-14 flex flex-col justify-between gap-8 border-b border-[#EEEEEE] pb-12 lg:flex-row lg:items-center">
          <div className="flex items-start gap-2">
            <span className="mt-1.5 text-[18px] font-semibold text-[#111111]">IDR</span>
            <span className="text-[52px] font-bold leading-none tracking-tight text-[#111111] md:text-[66px]">
              {item.price}
            </span>
            <span className="self-end pb-1 text-[20px] font-semibold text-[#111111] md:text-[24px]">
              {item.priceUnit}
            </span>
          </div>

          <div className="max-w-[520px]">
            <p className="text-[16px] leading-relaxed text-[#222222] md:text-[18px]">
              {item.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleConsult}
                className="cursor-pointer rounded-full bg-[#FE4445] px-7 py-3 text-[14px] font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#E63738] active:scale-95"
              >
                Konsultasi Gratis
              </button>
              <button
                type="button"
                onClick={handleConsult}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#469E73] bg-white px-7 py-3 text-[14px] font-medium text-[#469E73] transition-colors hover:bg-[#469E73] hover:text-white active:scale-95"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                Schedule Trip
              </button>
            </div>
          </div>
        </div>

        {/* 4. DETAIL PAKET (ITINERARY TABLE + FACILITIES) */}
        <div className="mt-12 rounded-[26px] border border-[#E5E5E5] bg-white p-6 shadow-sm md:p-9">
          <h2 className="text-[24px] font-semibold text-[#111111]">Detail Paket</h2>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Itinerary Table */}
            <div className="overflow-x-auto rounded-2xl border border-[#E0E0E0] lg:col-span-8">
              <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="bg-[#469E73] text-white">
                    <th className="px-4 py-3.5 font-semibold">No</th>
                    <th className="border-l border-white/20 px-4 py-3.5 font-semibold">
                      Waktu
                    </th>
                    <th className="border-l border-white/20 px-4 py-3.5 font-semibold">
                      Destinasi
                    </th>
                    <th className="border-l border-white/20 px-4 py-3.5 font-semibold">
                      Durasi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5]">
                  {item.itinerary.map((row) => (
                    <tr key={row.no} className="hover:bg-[#FBF9F5]">
                      <td className="px-4 py-3 font-medium text-[#333333]">{row.no}</td>
                      <td className="whitespace-nowrap border-l border-[#E5E5E5] px-4 py-3 text-[#333333]">
                        {row.waktu}
                      </td>
                      <td className="border-l border-[#E5E5E5] px-4 py-3 text-[#222222]">
                        {row.destinasi}
                      </td>
                      <td className="whitespace-nowrap border-l border-[#E5E5E5] px-4 py-3 text-[#333333]">
                        {row.durasi}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Facilities & Excludes */}
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl bg-[#FBF7EC] p-6">
                <h3 className="text-[16px] font-semibold text-[#111111]">
                  Fasilitas yang didapatkan
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] text-[#222222]">
                  {item.facilities.map((fac) => (
                    <li key={fac} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-[14px] font-bold text-[#111111]">✓</span>
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#FBF7EC] p-6">
                <h3 className="text-[16px] font-semibold text-[#111111]">
                  Biaya Tidak Termasuk
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] text-[#222222]">
                  {item.excludes.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-[14px] font-bold text-[#111111]">✓</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. TESTIMONIAL SECTION (YELLOW BANNER) */}
      <section className="relative overflow-hidden bg-[#FDB927] py-20 md:py-24">
        {/* Top-right pixel decor */}
        <div
          className="pointer-events-none absolute right-0 top-0 hidden md:grid md:grid-cols-3"
          aria-hidden="true"
        >
          <div className="h-14 w-14 bg-[#469E73] rounded-bl-2xl" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-[#469E73] rounded-tl-2xl rounded-br-2xl" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-[#469E73] rounded-tl-2xl" />
        </div>

        {/* Bottom-left pixel decor */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 hidden md:grid md:grid-cols-3"
          aria-hidden="true"
        >
          <div className="h-14 w-14 bg-white rounded-tr-2xl" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-transparent" />
          <div className="h-14 w-14 bg-[#469E73] rounded-tr-2xl" />
          <div className="h-14 w-14 bg-white rounded-tl-2xl" />
          <div className="h-14 w-14 bg-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1040px] px-6">
          <div className="rounded-[26px] bg-white p-8 shadow-xl md:p-14">
            <p className="text-[22px] font-normal leading-[1.42] text-[#111111] md:text-[30px]">
              {currentTestimonial.quote}
            </p>

            <div className="mt-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-[18px] font-bold text-[#111111]">
                  {currentTestimonial.author}
                </p>
                <p className="mt-0.5 text-[12px] text-[#555555]">
                  {currentTestimonial.role}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setTIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                  }
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#CCCCCC] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F5F5F5]"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setTIdx((prev) => (prev + 1) % testimonials.length)}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#CCCCCC] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F5F5F5]"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox for Bento Images */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxSrc(null)}
        >
          <div
            className="relative h-[75vh] w-full max-w-[960px] overflow-hidden rounded-3xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
            >
              ✕
            </button>
            <Image
              src={lightboxSrc}
              alt={item.title}
              fill
              sizes="960px"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
