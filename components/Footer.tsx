import Link from "next/link";
import { MandiriLogoMark } from "@/components/MandiriSvg";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-16 md:grid-cols-12 md:px-12 lg:px-16">
        {/* Brand column */}
        <div className="md:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3.5">
            <MandiriLogoMark className="h-12 w-12 shrink-0" />
            <div className="leading-tight">
              <span className="block text-[24px] font-semibold tracking-tight text-white">
                Mandiri Pribumi
              </span>
              <span className="block text-[14px] font-normal text-white/80">
                Tour &amp; Travel
              </span>
            </div>
          </Link>
          <p className="mt-6 max-w-[300px] text-[13px] leading-relaxed text-[#A3A3A3]">
            Comfortable, well-planned domestic journeys for families, schools,
            companies, and communities since 2004.
          </p>
        </div>

        {/* Company */}
        <div className="md:col-span-2">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
            COMPANY
          </h3>
          <ul className="mt-5 space-y-3.5 text-[14px] font-medium text-white">
            <li>
              <Link href="/about" className="transition-opacity hover:opacity-75">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/packages" className="transition-opacity hover:opacity-75">
                Packages
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="transition-opacity hover:opacity-75">
                Gallery
              </Link>
            </li>
          </ul>
        </div>

        {/* Address */}
        <div className="md:col-span-3">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
            Adress
          </h3>
          <div className="mt-5 space-y-5 text-[12px] leading-relaxed text-[#A3A3A3]">
            <div>
              <p className="font-semibold text-white">Bandung</p>
              <p className="mt-1">
                Menara Rajawali 26th Floor, Mega Kuningan, Jakarta, Indonesia 12950
              </p>
            </div>
            <div>
              <p className="font-semibold text-white">Semarang</p>
              <p className="mt-1">
                Menara Rajawali 26th Floor, Mega Kuningan, Jakarta, Indonesia 12950
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
            CONTACT
          </h3>
          <div className="mt-5 space-y-3 text-[13px] text-white">
            <p>
              <a
                href="tel:+6282322308719"
                className="transition-opacity hover:opacity-75"
              >
                +62 823-2230-8719
              </a>
            </p>
            <p>
              <a
                href="mailto:corporate@mandiripribumi.com"
                className="transition-opacity hover:opacity-75"
              >
                corporate@mandiripribumi.com
              </a>
            </p>
            <div className="flex items-center gap-3 pt-3">
              {["IG", "FB", "YT"].map((label) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[11px] font-medium text-[#A3A3A3] transition-colors hover:border-white hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
