"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

const links = [
  { href: "/agency-collapse", label: "Agency Collapse", englishOnly: true },
  { href: "/what-is-inclusionism", label: "Introduction" },
  { href: "/graph", label: "Graph" },
  { href: "/notes", label: "Canon" },
  { href: "/compare", label: "Compare" },
  { href: "/ideas", label: "Ideas" },
  { href: "/about/james-felton-keith", label: "Founder" },
  { href: "/publications", label: "Publications" },
  { href: "/pest", label: "PEST" },
  { href: "/what-is-inclusionism", label: "About" },
  { href: "/sitemap.xml", label: "Sitemap" }
];

function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  return first && isLocale(first) ? first : "en";
}

export default function SiteFooter() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);

  return (
    <footer className="border-t border-white/8 bg-black/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-[0.68rem] text-white/35 sm:px-6 md:flex-row md:items-center md:justify-between">
        <nav className="flex flex-wrap gap-x-4 gap-y-2">
          {links.map((item) => {
            const href = item.englishOnly || item.href.endsWith(".xml") ? item.href : localePath(locale, item.href);
            return (
              <Link key={`${item.label}-${item.href}`} href={href} className="font-semibold uppercase tracking-[0.14em] hover:text-signal">
                {item.label}
              </Link>
            );
          })}
        </nav>
        <p className="font-semibold uppercase tracking-[0.14em]">© Keith Institute</p>
      </div>
    </footer>
  );
}
