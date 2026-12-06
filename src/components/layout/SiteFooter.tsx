import Link from "next/link";
import { siteConfig } from "@/config/site";
import { footerColumns, footerCopy, footerLegalLinks } from "@/content/footer";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { FooterColumn } from "@/components/layout/FooterColumn";
import { Logo } from "@/components/layout/Logo";
import { HousePromoCard } from "@/components/promo/HousePromoCard";
import { LanguageMenu } from "@/components/language/LanguageMenu";
import { FeedbackButton } from "@/components/user-feedback/FeedbackButton";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { housePromos } from "@/config/house-promos";

const linkClasses = "text-[14px] text-secondary transition-colors hover:text-foreground sm:text-[15px]";

function FooterLink({ href, label }: { href: string; label: string }) {
  if (href.includes("#")) {
    return (
      <a href={href} className={linkClasses}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={linkClasses}>
      {label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="theme-dark overflow-hidden ink-panel pb-[env(safe-area-inset-bottom)] text-foreground">
      <Container className="flex flex-col gap-6 border-b border-separator py-10 sm:gap-10 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-xl flex-col gap-3 sm:gap-5">
          <Logo size="lg" />
          <h2 className="text-[24px] leading-[1.1] font-semibold tracking-[-0.028em] sm:text-[44px] sm:leading-[1.06] sm:tracking-[-0.03em]">
            {footerCopy.title}
          </h2>
          <p className="text-[14px] leading-relaxed text-secondary sm:text-[17px]">{footerCopy.description}</p>
        </div>
        <HousePromoCard promo={housePromos.footer} placement="footer" className="w-full max-w-sm" />
      </Container>

      <Container className="columns-1 gap-x-6 py-4 sm:columns-3 sm:py-16 lg:columns-5 xl:columns-6">
        {footerColumns.map((column) => (
          <FooterColumn key={column.title} title={column.title}>
            {column.links.map((link) => (
              <li key={link.label} className="min-w-0">
                <FooterLink href={link.href} label={link.label} />
              </li>
            ))}
          </FooterColumn>
        ))}
      </Container>

      <Container aria-hidden className="pt-2 max-sm:hidden">
        <p className="text-center text-[21vw] leading-[1.1] font-bold tracking-[-0.05em] text-foreground/12 select-none lg:text-[17rem]">
          {siteConfig.name}
        </p>
      </Container>

      <Container className="flex flex-col-reverse items-start justify-between gap-4 py-6 sm:flex-row sm:items-center sm:border-t sm:border-separator sm:py-7 sm:pb-9">
        <div className="flex flex-col gap-3">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLegalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-[13px] font-medium text-secondary transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-[13px] text-secondary">
            © <CurrentYear /> {siteConfig.name} · {footerCopy.productOf}. {footerCopy.legal}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <FeedbackButton className="rounded-lg text-[13px] font-medium text-secondary transition-colors hover:text-foreground" />
          <LanguageMenu className="-ml-2.5" />
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-medium text-secondary">{footerCopy.darkMode}</span>
            <ThemeSwitch />
          </div>
        </div>
      </Container>
    </footer>
  );
}
