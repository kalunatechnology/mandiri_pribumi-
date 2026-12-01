import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import ConfidenceCard from "@/components/ConfidenceCard";
import MotionReveal from "@/components/MotionReveal";
import { AboutHeroPhotoPuzzle } from "@/components/MandiriSvg";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Getting to know MandiriPribumi — founded in Bandung in 2004, two decades of journeys, trust, and growth across Indonesia.",
  path: "/about",
});

const milestones = [
  {
    year: "2004",
    title: "Founded in Bandung",
    description: "Our first chapter began with a focus on trusted domestic travel.",
  },
  {
    year: "2014",
    title: "Expanded to Semarang",
    description: "A new branch opened in response to growing customer demand.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        {/* 1. ABOUT HERO */}
        <section className="relative pb-16 pt-12 md:pb-24 md:pt-16">
          {/* Top-right pixel mosaic */}
          <div
            className="pointer-events-none absolute right-0 top-0 z-10 hidden lg:grid lg:grid-cols-3"
            aria-hidden="true"
          >
            <div className="h-20 w-20 bg-[#469E73] rounded-bl-3xl" />
            <div className="h-20 w-20 bg-[#FDB927]" />
            <div className="h-20 w-20 bg-[#FDB927] rounded-bl-3xl" />
            <div className="h-20 w-20" />
            <div className="h-20 w-20 bg-[#469E73] rounded-tl-3xl rounded-br-3xl" />
            <div className="h-20 w-20" />
            <div className="h-20 w-20 bg-[#FE4445] rounded-tr-3xl" />
            <div className="h-20 w-20" />
            <div className="h-20 w-20 bg-[#469E73] rounded-tl-3xl rounded-bl-3xl" />
          </div>

          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:px-16">
            <div className="lg:col-span-6">
              <h1 className="text-[46px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-[58px] xl:text-[68px]">
                Getting to know
                <br />
                MandiriPribumi.
              </h1>
              <p className="mt-6 max-w-[460px] text-[16px] leading-[1.6] text-[#333333] md:text-[18px]">
                Discover exciting domestic destinations with comfortable journeys,
                thoughtful service, and experiences made to stay with you.
              </p>
            </div>

            <div className="relative lg:col-span-6">
              <div className="mx-auto max-w-[660px]">
                <AboutHeroPhotoPuzzle />
              </div>
            </div>
          </div>
        </section>

        {/* 2. TWO DECADES OF JOURNEYS, TRUST & GROWTH */}
        <section className="relative mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-[40px] font-semibold leading-[1.12] tracking-tight text-[#111111] md:text-[54px]">
                <span className="block font-normal text-[#FE4445]">
                  Two decades of
                  <br />
                  journeys,
                </span>
                trust, &amp; growth.
              </h2>

              <div className="mt-7 max-w-[540px] space-y-5 text-[16px] leading-[1.65] text-[#333333]">
                <p>
                  MandiriPribumi was founded in Bandung in 2004 as a domestic travel
                  agency focused on comfortable, well-organized experiences. Over the
                  years, we have supported trips for schools, institutions, corporations,
                  families, and communities.
                </p>
                <p>
                  Growing customer demand led us to expand into Semarang in 2023.
                  Across both cities, our commitment remains unchanged: personal service,
                  thoughtful planning, and memorable experiences throughout Indonesia.
                </p>
              </div>
            </div>

            {/* Milestones */}
            <div className="lg:col-span-6 lg:pl-12 lg:pt-20">
              <div className="space-y-8">
                {milestones.map((m) => (
                  <div key={m.year} className="flex items-start gap-6">
                    <span className="w-16 shrink-0 pt-1 text-[18px] font-bold text-[#111111]">
                      {m.year}
                    </span>

                    {/* Red Diamond Icon */}
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center">
                      <span className="block h-5 w-5 rotate-45 rounded-[4px] border-2 border-[#FE4445]/30 bg-[#FE4445]" />
                    </div>

                    <div>
                      <h3 className="text-[17px] font-semibold text-[#111111]">
                        {m.title}
                      </h3>
                      <p className="mt-1 max-w-[280px] text-[13px] leading-relaxed text-[#666666]">
                        {m.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-right pixel decoration */}
          <div
            className="pointer-events-none absolute bottom-0 right-0 hidden lg:grid lg:grid-cols-3"
            aria-hidden="true"
          >
            <div className="h-14 w-14" />
            <div className="h-14 w-14 bg-[#469E73] rounded-tl-xl" />
            <div className="h-14 w-14" />
            <div className="h-14 w-14 bg-[#FE4445] rounded-tr-xl" />
            <div className="h-14 w-14" />
            <div className="h-14 w-14 bg-[#FE4445] rounded-tl-xl" />
          </div>
        </section>

        {/* 3. BUILT AROUND BETTER JOURNEYS (VISION & MISSION) */}
        <section className="bg-[#FBF9F5] py-20 md:py-24">
          <MotionReveal className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
            <h2 className="text-[38px] font-semibold leading-[1.12] tracking-tight text-[#111111] md:text-[52px]">
              <span className="font-normal text-[#469E73]">Built around</span> better
              journeys.
            </h2>
            <p className="mt-3 text-[15px] text-[#444444]">
              A few inspiring places to begin. Every itinerary can be shaped around your
              group.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
              {/* Vision */}
              <div className="flex min-h-[360px] flex-col justify-between rounded-[28px] bg-[#FDB927] p-10 text-[#111111] transition-transform duration-300 hover:-translate-y-1.5 md:p-12">
                <h3 className="font-hand text-[58px] font-bold leading-none md:text-[68px]">
                  Vision
                </h3>
                <p className="mt-10 max-w-[460px] text-[18px] leading-[1.55] md:text-[21px]">
                  To be the preferred domestic travel partner that brings unforgettable
                  journeys across the Indonesian archipelago to life.
                </p>
              </div>

              {/* Mission */}
              <div className="flex min-h-[360px] flex-col justify-between rounded-[28px] bg-[#FE4445] p-10 text-white transition-transform duration-300 hover:-translate-y-1.5 md:p-12">
                <h3 className="font-hand text-[58px] font-bold leading-none md:text-[68px]">
                  Mission
                </h3>
                <p className="mt-10 max-w-[480px] text-[18px] leading-[1.55] md:text-[21px]">
                  We are dedicated to crafting personalized, comfortable, and enriching
                  travel experiences for schools, organizations, and businesses.
                </p>
              </div>
            </div>
          </MotionReveal>
        </section>

        {/* 4. WHAT WE BRING TO EVERY TRIP */}
        <section className="relative mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-28 lg:px-16">
          {/* Left pixel decor */}
          <div
            className="pointer-events-none absolute left-0 top-8 hidden lg:grid lg:grid-cols-3"
            aria-hidden="true"
          >
            <div className="h-12 w-12" />
            <div className="h-12 w-12 bg-[#FE4445]" />
            <div className="h-12 w-12 bg-[#FE4445]" />
            <div className="h-12 w-12 bg-[#FE4445] rounded-tr-xl" />
            <div className="h-12 w-12" />
            <div className="h-12 w-12 bg-[#FE4445] rounded-bl-xl" />
            <div className="h-12 w-12 bg-[#469E73] rounded-br-xl" />
            <div className="h-12 w-12" />
            <div className="h-12 w-12" />
          </div>

          <h2 className="text-center text-[36px] font-medium tracking-tight text-[#111111] md:text-[48px]">
            What we bring to every trip.
          </h2>

          <div className="mx-auto mt-14 grid max-w-[820px] grid-cols-1 gap-8 sm:grid-cols-2">
            <ConfidenceCard
              handLabel="Trust"
              bgClass="bg-[#FFF4DA]"
              pixelClass="bg-[#FDB927]"
              rotateClass="-rotate-[2.5deg]"
              compact
            />
            <ConfidenceCard
              handLabel="Comfort"
              bgClass="bg-[#FFE4E4]"
              pixelClass="bg-[#FE4445]"
              rotateClass="rotate-[2.5deg]"
              compact
            />
            <ConfidenceCard
              handLabel="Reliable"
              bgClass="bg-[#D5FFF0]"
              pixelClass="bg-[#469E73]"
              rotateClass="-rotate-[2deg]"
              compact
            />
            <ConfidenceCard
              handLabel="Experience"
              bgClass="bg-[#DCF3FA]"
              pixelClass="bg-[#266678]"
              rotateClass="rotate-[2deg]"
              compact
            />
          </div>
        </section>

        {/* 5. CTA */}
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
