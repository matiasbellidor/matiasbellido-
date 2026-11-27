"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BrandName } from "@/components/fitness/shared";
import FounderLock from "@/components/founder-lock/FounderLock";
import logo from "@/app/icon.png";

/* Pie del hub: marca, links a las dos landings y al portfolio, y ©. En el
   celular va centrado sobre un eje; desde md, en bloques a los lados. */
export default function HubFooter() {
  const { t } = useLanguage();
  const f = t.hub.footer;
  const links = [
    { href: "/fitness", label: f.fitness },
    { href: "/educativo", label: f.educativo },
    { href: "/", label: f.portfolio },
  ];

  return (
    <footer className="relative px-4 pb-14 pt-8 sm:px-6 md:px-16 md:pb-6">
      <div className="mx-auto max-w-6xl border-t border-white/10 pt-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-3">
            <Image src={logo} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
            <BrandName className="text-[1.6rem]" sub={0.38} />
          </div>
          <nav aria-label={f.pages}>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="fit-focus inline-flex min-h-11 items-center rounded text-sm font-medium text-fg-soft transition-colors hover:text-fg">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-6 flex items-center justify-center gap-4 md:justify-between">
          <p className="text-center text-sm text-fg-muted md:text-left">
            © {new Date().getFullYear()} {f.rights}
          </p>
          <FounderLock className="absolute bottom-3 right-3 md:static" />{/* candado del acceso privado, temporal: ver FOUNDER-LOCK en LanguageContext */}
        </div>
      </div>
    </footer>
  );
}
