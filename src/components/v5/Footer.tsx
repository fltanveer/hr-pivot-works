import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { CurrentYear } from "@/components/site/CurrentYear";
import { FOOTER_NAV, SITE } from "@/content/site";
import { v5 } from "@/content/v5";

export function Footer() {
  return (
    <footer className="s-night border-t border-white/10">
      <div className="wrap grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo variant="compact" tone="white" height={24} />
          <p className="mt-5 max-w-[34ch] text-[14px] text-[#92a3b9]">
            {SITE.descriptor}. {SITE.areas.join(" and ")}.
          </p>
          <a href={`mailto:${SITE.email}`} className="mt-5 inline-block font-semibold text-white">
            {SITE.email}
          </a>
          <div className="mt-6 flex gap-2">
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="grid h-10 place-items-center rounded-[10px] border border-white/15 px-3 text-[13px] text-white hover:border-white/40">
              LinkedIn
            </a>
            <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="grid h-10 place-items-center rounded-[10px] border border-white/15 px-3 text-[13px] text-white hover:border-white/40">
              X
            </a>
          </div>
        </div>
        {FOOTER_NAV.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <p className="eyebrow">{col.title}</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={v5(l.href)} className="text-[#c7daf0] hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="md:col-span-2">
          <p className="eyebrow">Other designs</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li>
              <Link href="/" className="text-[#c7daf0] hover:text-white">
                Classic design
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-[13px] text-[#92a3b9]">
        <p>© <CurrentYear /> {SITE.legalName}</p>
        <p>
          {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
        </p>
      </div>
    </footer>
  );
}
