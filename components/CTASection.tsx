"use client";

import { useContactModal } from "@/components/ContactModal";
import { CtaRightMosaic, CtaTopLeftMosaic } from "@/components/MandiriSvg";

export default function CTASection({
  titleLine1 = "Ready for your next",
  titleLine2 = "adventure?",
  subtitle = "Let us help you plan a comfortable and unforgettable journey.",
  buttonLabel = "Contact our Team",
}: {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  buttonLabel?: string;
}) {
  const { openModal } = useContactModal();

  return (
    <section className="relative overflow-hidden bg-[#FE4445] py-24 text-center text-white md:py-28">
      {/* Top-left SVG mosaic decoration from section cta about.svg */}
      <CtaTopLeftMosaic className="pointer-events-none absolute left-0 top-0 hidden h-auto w-[240px] md:block xl:w-[300px]" />

      {/* Bottom-right SVG mosaic decoration from section cta about.svg */}
      <CtaRightMosaic className="pointer-events-none absolute bottom-0 right-0 hidden h-auto w-[300px] md:block lg:w-[380px] xl:w-[440px]" />

      <div className="relative z-10 mx-auto max-w-[780px] px-6">
        <h2 className="text-[40px] font-medium leading-[1.12] tracking-tight md:text-[56px]">
          {titleLine1}
          <br />
          {titleLine2}
        </h2>
        <p className="mt-5 text-[16px] text-white/95 md:text-[18px]">{subtitle}</p>
        <div className="mt-9">
          <button
            type="button"
            onClick={() => openModal()}
            className="cursor-pointer rounded-full bg-black px-8 py-3.5 text-[14px] font-medium text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#1A1A1A] active:scale-95"
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
