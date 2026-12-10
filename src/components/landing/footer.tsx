"use client";

import Link from "next/link";
import Image from "next/image";
import { useHomeLocale } from "@/context/home-locale-context";

export function LandingFooter() {
  const year = new Date().getFullYear();
  const { t } = useHomeLocale();

  return (
    <footer className="bg-card/50 border-t border-border/60 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/img/logo1.png"
                alt={t.header.brandName}
                width={34}
                height={34}
                className="w-8 h-8 object-contain"
              />
              <span className="font-bold text-base tracking-tight text-foreground">
                {t.header.brandName}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-muted-foreground/80">
              CNPJ: 51.144.507/0001-50
            </p>
          </div>

          {/* Plataforma (SEO internal linking) */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">
              {t.footer.platformHeading}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/avatar-digital"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkAvatar}
                </Link>
              </li>
              <li>
                <Link
                  href="/arvore-genealogica-3d"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkTree}
                </Link>
              </li>
              <li>
                <Link
                  href="/cartas-para-o-futuro"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkLetters}
                </Link>
              </li>
              <li>
                <Link
                  href="/guias"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkGuides}
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkFeatures}
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkPricing}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">
              {t.footer.legalHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/termos-de-uso"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkTerms}
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkPrivacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-cookies"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkCookies}
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-reembolso"
                  className="hover:text-foreground transition-colors"
                >
                  {t.footer.linkRefund}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">
              {t.footer.supportHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                {t.footer.emailLabel}:{" "}
                <a
                  href="mailto:help@minhaherancadigital.com"
                  className="hover:text-foreground transition-colors"
                >
                  help@minhaherancadigital.com
                </a>
              </li>
              <li>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/5511975271829"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  +55 11 97527-1829
                </a>
              </li>
              <li>DPO (LGPD): dpo@minhaherancadigital.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {year} {t.header.brandName}. {t.footer.rightsReserved}
          </p>
          <p>
            <a
              href="https://www.mopia.com.br/agencia/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {t.footer.developedBy}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
