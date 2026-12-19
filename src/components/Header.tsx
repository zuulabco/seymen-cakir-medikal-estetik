import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { navLinks } from "@/components/nav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Wordmark } from "@/components/Wordmark";

export function Header() {
  const left = navLinks.slice(0, 3);
  const right = navLinks.slice(3);
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-porcelain/90 backdrop-blur-md">
      <div className="wrap grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center md:h-[5.25rem]">
        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {left.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="t-caps py-2 transition-opacity hover:opacity-55">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="lg:hidden" />

        <Link href="/" rel="home" className="justify-self-center">
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end gap-8">
          {right.map((l) => (
            <Link key={l.href} href={l.href} className="t-caps hidden py-2 transition-opacity hover:opacity-55 lg:inline">
              {l.label}
            </Link>
          ))}
          <WhatsAppButton className="hidden min-h-11 px-5 md:inline-flex" label="WhatsApp" />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
