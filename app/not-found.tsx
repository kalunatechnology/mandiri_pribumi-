import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col items-center justify-center px-6 py-24 text-center">
        <span className="rounded-full bg-[#FFF0F0] px-4 py-1.5 text-[13px] font-semibold text-[#FE4445]">
          404 — Page Not Found
        </span>
        <h1 className="mt-4 text-[40px] font-semibold tracking-tight text-[#111111]">
          Looks like this route took a detour.
        </h1>
        <p className="mt-3 text-[16px] text-[#555555]">
          Let&apos;s get you back on track to explore our domestic travel packages.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-[#FE4445] px-7 py-3 text-[14px] font-medium text-white hover:bg-[#E63738]"
        >
          Back to Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
