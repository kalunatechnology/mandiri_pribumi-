import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeHeroActions from "@/components/HomeHeroActions";
import HomePackagesRow from "@/components/HomePackagesRow";
import ConfidenceCard from "@/components/ConfidenceCard";
import MotionReveal from "@/components/MotionReveal";
import AnimatedStat from "@/components/AnimatedStat";
import {
  CompassIcon,
  HeroPhotoPuzzle,
  HomeAboutPhotoPuzzle,
  HomeHeroMosaic,
  ThreeDiamondsBadge,
} from "@/components/MandiriSvg";
import { listActivePackages } from "@/data/repositories/packages";
import { listActiveStats } from "@/data/repositories/stats";
import {
  SITE_DESCRIPTION,
  SITE_NAVIGATION_ITEMS,
  SITE_TITLE,
  buildHomePageJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_TITLE,
  description:
    "Discover exciting domestic destinations with comfortable journeys, thoughtful service, and experiences made to stay with you since 2004.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const featuredPackages = listActivePackages().slice(0, 3);
  const stats = listActiveStats();

  return (
    <>
      <JsonLd id="home-webpage-schema" data={buildHomePageJsonLd()} />
      <Navbar />
      <main className="w-full overflow-x-hidden">
        {/* Semantic Sitelinks Navigation for Search Crawlers */}
        <section aria-labelledby="mandiri-brand-overview" className="sr-only">
          <h2 id="mandiri-brand-overview">{SITE_TITLE}</h2>
          <p>{SITE_DESCRIPTION}</p>
          <nav aria-label="Explore Mandiri Pribumi Sitelinks">
            {SITE_NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                itemProp="url"
                itemScope
                itemType="https://schema.org/SiteNavigationElement"
              >
                <span itemProp="name">{item.name}</span>
                <p itemProp="description">{item.description}</p>
              </Link>
            ))}
          </nav>
        </section>

        {/* 1. HERO SECTION */}
        <section className="hero-grid-bg relative pb-12 pt-10 md:pt-14">
          {/* Top-right decorative SVG mosaic */}
          <HomeHeroMosaic className="pointer-events-none absolute right-0 top-0 hidden h-auto w-[280px] lg:block xl:w-[330px]" />

          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:px-16">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="text-[48px] font-medium leading-[1.06] tracking-[-0.03em] text-[#111111] sm:text-[62px] xl:text-[74px]">
                <span className="block font-normal text-[#FE4445]">Create</span>
                unforgettable
                <br />
                memories.
              </h1>
              <p className="mt-6 max-w-[460px] text-[16px] leading-[1.6] text-[#333333] md:text-[18px]">
                Discover exciting domestic destinations with comfortable journeys,
                thoughtful service, and experiences made to stay with you.
              </p>

              <HomeHeroActions />

              <div className="mt-8 flex items-center gap-4">
                <ThreeDiamondsBadge className="h-9 w-auto shrink-0" />
                <div>
                  <p className="text-[14px] font-semibold text-[#111111]">
                    245+ happy customers
                  </p>
                  <p className="text-[12px] text-[#666666]">
                    Families, schools &amp; companies
                  </p>
                </div>
              </div>
            </div>

            {/* Right Puzzle Photo + Floating Cards */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[660px]">
                <div className="transition-transform duration-700 ease-out hover:scale-[1.015]">
                  <HeroPhotoPuzzle />
                </div>

                {/* Floating Card: Established Since 2004 */}
                <div className="animate-float-slow absolute -left-2 top-[16%] rounded-2xl bg-white px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.08)] sm:left-0 md:-left-6 md:px-6 md:py-4">
                  <p className="text-[12px] text-[#555555]">Established</p>
                  <p className="mt-0.5 text-[22px] font-bold tracking-tight text-[#FE4445] md:text-[26px]">
                    Since 2004
                  </p>
                </div>

                {/* Floating Card: Connecting Indonesia */}
                <div className="animate-float-tilted absolute bottom-[6%] right-0 rounded-2xl bg-white px-6 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.08)] md:-right-4">
                  <p className="text-[12px] text-[#555555]">Connecting</p>
                  <p className="mt-0.5 text-[24px] font-semibold tracking-tight text-[#469E73] md:text-[28px]">
                    Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. STATS BANNER */}
          <div className="mx-auto mt-12 max-w-[1440px] px-6 md:px-12 lg:px-16">
            <MotionReveal>
              <div className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#E5E5E5] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] lg:grid-cols-12">
                <div className="grid grid-cols-1 divide-y divide-[#EEEEEE] px-8 py-7 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-9 lg:px-12">
                  {stats.map((stat) => (
                    <div key={stat.key} className="py-3 sm:px-6 sm:py-1 first:sm:pl-0">
                      <p className="text-[36px] font-bold leading-none tracking-tight text-[#111111] md:text-[44px]">
                        <AnimatedStat
                          value={stat.value}
                          suffix={stat.suffix}
                          prefix={stat.prefix}
                        />
                      </p>
                      <p className="mt-2 text-[13px] text-[#555555]">{stat.labelLine1}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3.5 bg-[#469E73] px-8 py-7 text-white lg:col-span-3">
                  <CompassIcon className="h-7 w-7 shrink-0" />
                  <p className="text-[17px] leading-snug">
                    Exploring Indonesia <strong className="font-semibold">together.</strong>
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>

        {/* 3. YOUR JOURNEY, OUR COMMITMENT */}
        <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-16">
          <MotionReveal className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Left Composite Image */}
            <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
              <div className="transition-transform duration-700 ease-out hover:scale-[1.015]">
                <HomeAboutPhotoPuzzle />
              </div>

              {/* Red Tilted 20+ Badge */}
              <div className="animate-float-slow absolute left-3 top-4 -rotate-[12deg] rounded-[22px] bg-[#FE4445] px-6 py-5 text-center text-white shadow-lg">
                <p className="text-[36px] font-bold leading-none">20+</p>
                <p className="mt-1 text-[11px] leading-tight text-white/95">
                  years of
                  <br />
                  experiences
                </p>
              </div>

              {/* Bottom Right White-Bordered Inset */}
              <div className="absolute bottom-6 right-0 h-[150px] w-[150px] overflow-hidden rounded-[22px] border-[8px] border-white bg-white shadow-xl transition-transform duration-500 hover:scale-105 sm:h-[175px] sm:w-[175px]">
                <Image
                  src="/images/team-highfive.webp"
                  alt="Travelers celebrating together"
                  fill
                  sizes="175px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Story Copy */}
            <div className="lg:col-span-7 lg:pl-8">
              <h2 className="text-[40px] font-semibold leading-[1.12] tracking-tight text-[#111111] md:text-[54px]">
                <span className="block font-normal text-[#FE4445]">Your journey,</span>
                our commitment.
              </h2>

              <div className="mt-6 max-w-[560px] space-y-4 text-[16px] leading-[1.65] text-[#333333]">
                <p>
                  MandiriPribumi began in Bandung with a simple belief: every trip
                  should feel comfortable, joyful, and genuinely cared for. Today, our
                  team helps families, schools, companies, and communities experience
                  the best of Indonesia.
                </p>
                <p>
                  From the first conversation to the journey home, we bring
                  experience, clear planning, and personal attention to every detail.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-block rounded-full bg-[#FDB927] px-7 py-3 text-[13px] font-semibold text-[#111111] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F0AD1B] hover:shadow-md active:scale-95"
                >
                  Discover Our Story
                </Link>
              </div>
            </div>
          </MotionReveal>
        </section>

        {/* 4. FIND YOUR NEXT ADVENTURE */}
        <section className="bg-[#FBF9F5] py-20 md:py-24">
          <MotionReveal className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="text-[38px] font-semibold leading-[1.12] tracking-tight text-[#111111] md:text-[52px]">
                  <span className="font-normal text-[#469E73]">Find your</span> next
                  adventure.
                </h2>
                <p className="mt-3 text-[15px] text-[#444444]">
                  A few inspiring places to begin. Every itinerary can be shaped around
                  your group.
                </p>
              </div>
              <Link
                href="/packages"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#CCCCCC] bg-white px-6 py-3 text-[13px] font-medium text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:shadow-sm"
              >
                View All Package <span aria-hidden="true">→</span>
              </Link>
            </div>

            <HomePackagesRow packages={featuredPackages} />
          </MotionReveal>
        </section>

        {/* 5. TRAVEL WITH CONFIDENCE */}
        <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-16">
          <MotionReveal>
            <div className="text-center">
              <h2 className="text-[36px] font-medium tracking-tight text-[#111111] md:text-[48px]">
                Travel with confidence.
              </h2>
              <p className="mt-3 text-[15px] text-[#555555] md:text-[17px]">
                Warm hospitality backed by years of practical experience.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <ConfidenceCard
                handLabel="Experienced"
                title="Since 2004"
                description="Two decades of planning reliable domestic journeys."
                bgClass="bg-[#FFF4DA]"
                pixelClass="bg-[#FDB927]"
                rotateClass="-rotate-[2deg]"
              />
              <ConfidenceCard
                handLabel="Trusted by"
                title="245+ Customers"
                description="Chosen by institutions, schools, companies, and families."
                bgClass="bg-[#FFE4E4]"
                pixelClass="bg-[#FE4445]"
                rotateClass="rotate-[1.8deg]"
              />
              <ConfidenceCard
                handLabel="Domestic"
                title="Travel Expertise"
                description="Thoughtful itineraries across Indonesia's best destinations."
                bgClass="bg-[#D5FFF0]"
                pixelClass="bg-[#469E73]"
                rotateClass="-rotate-[1.5deg]"
              />
              <ConfidenceCard
                handLabel="Unlimited"
                title="Personalized Experiences"
                description="Every journey shaped around the needs of your group."
                bgClass="bg-[#DCF3FA]"
                pixelClass="bg-[#266678]"
                rotateClass="rotate-[2deg]"
              />
            </div>
          </MotionReveal>
        </section>

        {/* 6. MEMORIES MADE ALONG THE WAY */}
        <section className="mx-auto max-w-[1440px] px-6 pb-24 pt-6 md:px-12 lg:px-16">
          <MotionReveal>
            <div className="text-center">
              <h2 className="text-[40px] font-medium leading-[1.1] tracking-tight text-[#111111] md:text-[54px]">
                Memories made
                <span className="block text-[#FE4445]">along the way.</span>
              </h2>
              <p className="mt-4 text-[15px] text-[#444444] md:text-[16px]">
                Every destination has a story. Explore moments from our travel
                experiences.
              </p>
            </div>

            {/* Bento Grid */}
            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Tall Left Photo */}
              <Link
                href="/gallery/atv-riding"
                className="group relative h-[420px] overflow-hidden rounded-[28px] lg:col-span-5 lg:h-[640px]"
              >
                <Image
                  src="/images/gallery-atv.webp"
                  alt="ATV Riding adventure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-5 left-6 text-[18px] font-medium text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                  ATV Riding — Ubud, Bali
                </span>
              </Link>

              {/* Right Column */}
              <div className="grid grid-cols-1 gap-5 lg:col-span-7">
                <Link
                  href="/gallery/rafting-experience"
                  className="group relative h-[280px] overflow-hidden rounded-[28px] lg:h-[310px]"
                >
                  <Image
                    src="/images/gallery-rafting.webp"
                    alt="White water rafting group adventure"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute bottom-5 left-6 text-[18px] font-medium text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    White Water Rafting — Magelang
                  </span>
                </Link>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Link
                    href="/gallery/onboard-tour-guide"
                    className="group relative h-[260px] overflow-hidden rounded-[28px] lg:h-[310px]"
                  >
                    <Image
                      src="/images/hero-bus.webp"
                      alt="Tour guide onboard coach"
                      fill
                      sizes="(max-width: 640px) 100vw, 29vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-5 left-6 text-[16px] font-medium text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                      Guided Coach Journey
                    </span>
                  </Link>
                  <Link
                    href="/gallery/lembang-forest"
                    className="group relative h-[260px] overflow-hidden rounded-[28px] lg:h-[310px]"
                  >
                    <Image
                      src="/images/campfire-top.webp"
                      alt="Group campfire gathering"
                      fill
                      sizes="(max-width: 640px) 100vw, 29vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-5 left-6 text-[16px] font-medium text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                      Lembang Forest Campfire
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-[#CCCCCC] bg-white px-7 py-3 text-[13px] font-medium text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:shadow-sm"
              >
                Explore Full Gallery <span aria-hidden="true">→</span>
              </Link>
            </div>
          </MotionReveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
