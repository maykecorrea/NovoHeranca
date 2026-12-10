"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, LogIn } from "lucide-react";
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
import { usePathname } from "next/navigation";

export function LandingHeader() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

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
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Avatar Digital
      </Link>
      <Link
        href="/arvore-genealogica-3d"
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Árvore 3D
      </Link>
      <Link
        href="/cartas-para-o-futuro"
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Cartas Futuras
      </Link>
      <Link
        href="/guias"
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Guias
      </Link>
      <Link
        href="/pricing"
        className={navLinkClass}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Planos
      </Link>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="link"
            className="text-sm font-medium p-0 h-auto text-inherit hover:text-primary"
          >
            Indique e Ganhe
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Indique um Amigo e Ganhe!</DialogTitle>
            <DialogDescription>
              Compartilhe o Minha Herança Digital com quem você ama e, para cada
              novo assinante que vier pelo seu link, você ganha{" "}
              <strong className="text-primary">1 mês grátis</strong> na sua
              assinatura!
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <h4 className="font-semibold mb-2">Como funciona:</h4>
            <ol className="list-decimal list-inside text-sm space-y-2 text-muted-foreground">
              <li>Crie sua conta ou faça login no Minha Herança Digital.</li>
              <li>No seu painel, acesse a seção &ldquo;Indique e Ganhe&rdquo;.</li>
              <li>Copie seu link pessoal e envie para familiares e amigos.</li>
              <li>
                Ganhe 1 mês grátis para cada pessoa que se tornar assinante!
              </li>
            </ol>
          </div>
          <DialogFooter>
            <Button asChild className="w-full">
              <Link href="/login">
                <LogIn className="mr-2 h-4 w-4" />
                Fazer Login para Participar
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );

  const headerTextColor =
    isHomePage && !hasScrolled ? "text-white" : "text-foreground";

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
            alt="Minha Herança Digital"
            width={40}
            height={40}
            className="w-9 h-9 object-contain"
            priority
          />
          <span className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap hidden sm:inline">
            Minha Herança Digital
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
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild size="sm" className="rounded-xl font-semibold px-4">
              <Link href="/signup?plan=mensal">Testar 14 Dias Grátis</Link>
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
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild size="sm" className="rounded-lg text-xs px-3">
              <Link href="/signup?plan=mensal">Testar Grátis</Link>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label="Alternar tema claro ou escuro"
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
                  aria-label="Abrir menu"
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
                        Começar 14 Dias Grátis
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
                      <span>Alternar Tema</span>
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
