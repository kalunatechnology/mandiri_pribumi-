"use client";

import Link from "next/link";
import { useContactModal } from "@/components/ContactModal";

export default function HomeHeroActions() {
  const { openModal } = useContactModal();

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3.5">
      <Link
        href="/packages"
        className="rounded-full bg-[#FE4445] px-7 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[#E63738]"
      >
        Explore Our Packages
      </Link>
      <button
        type="button"
        onClick={() => openModal()}
        className="cursor-pointer rounded-full border border-[#FE4445]/50 bg-white px-7 py-3.5 text-[14px] font-medium text-[#FE4445] transition-colors hover:bg-[#FFF5F5]"
      >
        Get In Touch
      </button>
    </div>
  );
}
