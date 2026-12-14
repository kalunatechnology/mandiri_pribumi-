import Link from "next/link";
import { MandiriLogoMark } from "@/components/MandiriSvg";
import { BRAND, SITE_NAVIGATION_ITEMS } from "@/lib/seo";

const SOCIAL_LINKS = [
  { label: "IG", name: "Instagram", href: BRAND.sameAs[0] },
  { label: "FB", name: "Facebook", href: BRAND.sameAs[1] },
  { label: "YT", name: "YouTube", href: BRAND.sameAs[2] },
];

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
                {BRAND.name}
              </span>
              <span className="block text-[14px] font-normal text-white/80">
                Tour &amp; Travel
              </span>
            </div>
          </Link>
          <p className="mt-6 max-w-[300px] text-[13px] leading-relaxed text-[#A3A3A3]">
            Comfortable, well-planned domestic journeys for families, schools,
            companies, and communities since {BRAND.foundingDate}.
          </p>
        </div>

        {/* Company */}
        <div className="md:col-span-2">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
            COMPANY
          </h3>
          <ul className="mt-5 space-y-3.5 text-[14px] font-medium text-white">
            {SITE_NAVIGATION_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-opacity hover:opacity-75">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Address */}
        <div className="md:col-span-3">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#777777]">
            OFFICES
          </h3>
          <div className="mt-5 space-y-5 text-[12px] leading-relaxed text-[#A3A3A3]">
            {BRAND.branches.map((branch) => (
              <div key={branch.addressLocality}>
                <p className="font-semibold text-white">{branch.addressLocality}</p>
                <p className="mt-1">
                  {branch.streetAddress}, {branch.addressLocality}, {branch.addressRegion}{" "}
                  {branch.postalCode}
                </p>
              </div>
            ))}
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
                href={`tel:${BRAND.phone.replace(/-/g, "")}`}
                className="transition-opacity hover:opacity-75"
              >
                {BRAND.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${BRAND.email}`}
                className="transition-opacity hover:opacity-75"
              >
                {BRAND.email}
              </a>
            </p>
            <div className="flex items-center gap-3 pt-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[11px] font-medium text-[#A3A3A3] transition-colors hover:border-white hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
