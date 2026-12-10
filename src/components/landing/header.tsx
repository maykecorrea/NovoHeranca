"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, LogIn, Globe, Check, Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import Image from "next/image";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";
import { useHomeLocale } from "@/context/home-locale-context";
import { LOCALE_META, SUPPORTED_LOCALES } from "@/lib/i18n/geo-locale";
import { BetaBadge } from "@/components/ui/beta-badge";

export function LandingHeader() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const {
    locale,
    t,
    detectedCountry,
    isManualOverride,
    isInteractiveProvider,
    setLocale,
    resetToAutoIp,
  } = useHomeLocale();
  const activeMeta = LOCALE_META[locale];

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 24);
    };

    if (!isHomePage) {
      setHasScrolled(true);
    } else {
      handleScroll();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHomePage]);

  const navLinkClass =
    "text-sm font-medium transition-colors hover:text-primary underline-offset-4 hover:underline";

  const navLinks = (
    <>
      <Link
        href="/avatar-digital"
        className={cn(navLinkClass, "inline-flex items-center gap-1.5")}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <span>{t.header.navAvatar}</span>
        <BetaBadge
          size="xs"
          className={
            isHomePage && !hasScrolled
              ? "text-amber-200 border-amber-300/50"
              : undefined
          }
        />
      </Link>
      <Link
        href="/arvore-genealogica-3d"
        className={cn(navLinkClass, "inline-flex items-center gap-1.5")}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <span>{t.header.navTree}</span>
        <BetaBadge
          size="xs"
          className={
            isHomePage && !hasScrolled
              ? "text-amber-200 border-amber-300/50"
              : undefined
          }
        />
      </Link>
      <Link
        href="/cartas-para-o-futuro"
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {t.header.navLetters}
      </Link>
      <Link
        href="/guias"
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {t.header.navGuides}
      </Link>
      <Link
        href="/pricing"
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {t.header.navPlans}
      </Link>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="link"
            className="text-sm font-medium p-0 h-auto text-inherit hover:text-primary"
          >
            {t.header.navReferral}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.header.referralTitle}</DialogTitle>
            <DialogDescription>
              {t.header.referralDescBefore}
              <strong className="text-primary">
                {t.header.referralDescHighlight}
              </strong>
              {t.header.referralDescAfter}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <h4 className="font-semibold mb-2">{t.header.referralHowTitle}</h4>
            <ol className="list-decimal list-inside text-sm space-y-2 text-muted-foreground">
              {t.header.referralSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <DialogFooter>
            <Button asChild className="w-full">
              <Link href="/login">
                <LogIn className="mr-2 h-4 w-4" />
                {t.header.referralLoginCta}
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );

  const headerTextColor =
    isHomePage && !hasScrolled ? "text-white" : "text-foreground";

  const languageSwitcher = isInteractiveProvider ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          aria-label={t.header.languageMenuTitle}
          className={cn(
            "h-8 px-2.5 rounded-xl gap-1.5 text-xs font-semibold border transition-colors",
            isHomePage && !hasScrolled
              ? "text-white/90 hover:text-white bg-white/[0.06] hover:bg-white/15 border-white/15"
              : "text-foreground bg-muted/50 hover:bg-muted border-border/70"
          )}
        >
          <Globe className="h-3.5 w-3.5 text-amber-400 shrink-0" />
          <span>{activeMeta.shortLabel}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 rounded-xl">
        <DropdownMenuLabel className="flex items-center justify-between text-xs">
          <span>{t.header.languageMenuTitle}</span>
          {detectedCountry && (
            <span className="text-[10px] font-medium text-muted-foreground">
              IP: {detectedCountry}
            </span>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {SUPPORTED_LOCALES.map((code) => {
          const meta = LOCALE_META[code];
          const isSelected = code === locale;
          return (
            <DropdownMenuItem
              key={code}
              onClick={() => setLocale(code)}
              className="flex items-center justify-between cursor-pointer rounded-lg"
            >
              <span className="flex items-center gap-2 text-sm">
                <span>{meta.flag}</span>
                <span className={cn(isSelected && "font-semibold")}>
                  {meta.nativeName}
                </span>
              </span>
              {isSelected && <Check className="h-3.5 w-3.5 text-primary" />}
            </DropdownMenuItem>
          );
        })}
        {isManualOverride && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                void resetToAutoIp();
              }}
              className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer rounded-lg"
            >
              <Compass className="h-3.5 w-3.5 text-primary" />
              <span>{t.header.autoByIpOption}</span>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  ) : null;

  return (
    <header
      className={cn(
        "px-4 lg:px-6 h-20 flex items-center fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        hasScrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60 shadow-sm"
          : "bg-gradient-to-b from-[#050a14]/75 to-transparent border-b border-transparent",
        headerTextColor
      )}
    >
      <div className="container mx-auto flex items-center justify-between w-full gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Image
            src="/img/logo1.png"
            alt={t.header.brandName}
            width={40}
            height={40}
            className="w-9 h-9 object-contain"
            priority
          />
          <span className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap hidden sm:inline">
            {t.header.brandName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6"
        >
          {navLinks}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {languageSwitcher}

          <div className="hidden sm:flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className={cn(
                "font-medium",
                isHomePage && !hasScrolled
                  ? "text-white/90 hover:text-white hover:bg-white/10"
                  : ""
              )}
            >
              <Link href="/login">{t.header.signIn}</Link>
            </Button>
            <Button asChild size="sm" className="rounded-xl font-semibold px-4">
              <Link href="/signup?plan=mensal">{t.header.tryFreeLong}</Link>
            </Button>
          </div>

          <div className="sm:hidden flex items-center gap-1.5">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className={cn(
                "text-xs px-2.5",
                isHomePage && !hasScrolled
                  ? "text-white hover:bg-white/10"
                  : ""
              )}
            >
              <Link href="/login">{t.header.signIn}</Link>
            </Button>
            <Button asChild size="sm" className="rounded-lg text-xs px-3">
              <Link href="/signup?plan=mensal">{t.header.tryFreeShort}</Link>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={t.header.toggleThemeAria}
            className={cn(
              "hidden md:inline-flex rounded-xl",
              isHomePage && !hasScrolled
                ? "text-white/85 hover:text-white hover:bg-white/10"
                : ""
            )}
          >
            <Sun className="h-[1.1rem] w-[1.1rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.1rem] w-[1.1rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {/* Mobile Menu */}
          <div className="flex lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t.header.openMenuAria}
                  className={
                    isHomePage && !hasScrolled
                      ? "text-white hover:bg-white/10"
                      : ""
                  }
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[270px] sm:w-[300px]">
                <nav className="flex flex-col items-start justify-center h-full gap-6 px-2">
                  <div className="flex flex-col items-start gap-5 text-base">
                    {navLinks}
                  </div>
                  <div className="pt-4 border-t border-border w-full flex flex-col gap-2">
                    <Button asChild className="w-full rounded-xl">
                      <Link
                        href="/signup?plan=mensal"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {t.header.mobileStartCta}
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        setTheme(theme === "light" ? "dark" : "light")
                      }
                      className="w-full rounded-xl flex items-center justify-center gap-2"
                    >
                      <Sun className="h-4 w-4 dark:hidden" />
                      <Moon className="h-4 w-4 hidden dark:inline" />
                      <span>{t.header.toggleTheme}</span>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
