import Link from "next/link";
import Image from "next/image";

export function LandingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card/50 border-t border-border/60 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/img/logo1.png"
                alt="Minha Herança Digital"
                width={34}
                height={34}
                className="w-8 h-8 object-contain"
              />
              <span className="font-bold text-base tracking-tight text-foreground">
                Minha Herança Digital
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Preservando vozes, memórias, raízes familiares em 3D e o cuidado
              de quem você ama com segurança ponta a ponta.
            </p>
            <p className="text-xs text-muted-foreground/80">
              CNPJ: 51.144.507/0001-50
            </p>
          </div>

          {/* Plataforma (SEO internal linking) */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">
              Plataforma &amp; Guias
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/avatar-digital"
                  className="hover:text-foreground transition-colors"
                >
                  Avatar Digital (Personalidade &amp; Voz)
                </Link>
              </li>
              <li>
                <Link
                  href="/arvore-genealogica-3d"
                  className="hover:text-foreground transition-colors"
                >
                  Árvore Genealógica 3D
                </Link>
              </li>
              <li>
                <Link
                  href="/cartas-para-o-futuro"
                  className="hover:text-foreground transition-colors"
                >
                  Cartas para o Futuro
                </Link>
              </li>
              <li>
                <Link
                  href="/guias"
                  className="hover:text-foreground transition-colors"
                >
                  Guias de Herança Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="hover:text-foreground transition-colors"
                >
                  Todos os Recursos
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-foreground transition-colors"
                >
                  Planos e Teste Grátis
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">Legal</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/termos-de-uso"
                  className="hover:text-foreground transition-colors"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="hover:text-foreground transition-colors"
                >
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-cookies"
                  className="hover:text-foreground transition-colors"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-reembolso"
                  className="hover:text-foreground transition-colors"
                >
                  Política de Reembolso
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">
              Atendimento
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                E-mail:{" "}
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
          <p>© {year} Minha Herança Digital. Todos os direitos reservados.</p>
          <p>
            <a
              href="https://www.mopia.com.br/agencia/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Desenvolvido pela Agencia 1Day
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
