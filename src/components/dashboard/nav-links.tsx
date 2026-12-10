
"use client";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Archive,
  Users,
  Settings,
  Shield,
  PanelLeft,
  CalendarClock,
  ShieldCheck,
  Camera,
  Smartphone,
  Gift,
  Bot,
  TreePine,
  MessageCircle,
  HeartHandshake,
  Plug,
} from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar"; // Importar o hook
import { useIsMobile } from "@/hooks/use-mobile";
import { BetaBadge } from "@/components/ui/beta-badge";

type LinkItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  exact?: boolean;
  mobileOnly?: boolean;
  desktopOnly?: boolean;
  isSpecial?: boolean;
  isBeta?: boolean;
};

const links: LinkItem[] = [
  { href: "/dashboard", label: "Painel", icon: PanelLeft, exact: true },
  { href: "/dashboard/memories", label: "Memórias", icon: Archive },
  { href: "/dashboard/gravador", label: "Gravar Recordação", icon: Camera, desktopOnly: true },
  { href: "/dashboard/mobile-record", label: "Gravação Celular", icon: Smartphone, mobileOnly: true },
  { href: "/dashboard/calendar", label: "Agendamentos", icon: CalendarClock },
  { href: "/dashboard/recipients", label: "Herdeiros Digitais", icon: Users },
  { href: "/dashboard/avatar-digital", label: "Avatar Digital", icon: Bot, isBeta: true },
  { href: "/dashboard/arvore-genealogica", label: "Árvore 3D", icon: TreePine, isBeta: true },
  { href: "/dashboard/avatar-chat", label: "Chat Avatares", icon: MessageCircle, isBeta: true },
  { href: "/dashboard/circulo-familiar", label: "Círculo Familiar", icon: HeartHandshake, isBeta: true },
  { href: "/dashboard/integracoes", label: "WhatsApp & IA", icon: Plug, isBeta: true },
  { href: "/dashboard/settings", label: "Configurações", icon: Settings },
  { href: "/dashboard/2factor", label: "2Factor", icon: ShieldCheck },
  { href: "/dashboard/subscription", label: "Assinatura", icon: Shield },
  { href: "/dashboard/share", label: "Indique e Ganhe", icon: Gift, isSpecial: true },
];

export function NavLinks() {
  const pathname = usePathname();
  const { setOpen, setOpenMobile } = useSidebar();
  const isMobile = useIsMobile();

  const handleSelectModule = () => {
    setOpenMobile(false);
    setOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  };

  return (
    <SidebarMenu className="gap-0.5">
      {links.map((link) => {
        const isActive = link.exact
          ? pathname === link.href
          : pathname.startsWith(link.href);
        
        if (isMobile && link.desktopOnly) return null;
        if (!isMobile && link.mobileOnly) return null;
        
        return (
            <SidebarMenuItem key={link.href} data-active={isActive}>
                <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    tooltip={{
                      children: link.isBeta ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span>{link.label}</span>
                          <BetaBadge size="xs" />
                        </span>
                      ) : (
                        link.label
                      ),
                    }}
                    onClick={handleSelectModule}
                    className={
                      isActive
                        ? "relative h-8 overflow-hidden rounded-lg border border-primary/45 bg-gradient-to-r from-primary/25 via-primary/15 to-sky-500/5 text-[13px] text-white font-semibold shadow-[0_0_18px_-4px_hsl(var(--primary)/0.65)] ring-1 ring-primary/30 transition-all duration-300 before:content-[''] before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-1 before:rounded-full before:bg-primary before:shadow-[0_0_12px_hsl(var(--primary))] group-data-[collapsible=icon]:before:hidden group-data-[collapsible=icon]:justify-center"
                        : "h-8 rounded-lg border border-transparent text-[13px] text-sidebar-foreground/80 hover:text-white hover:bg-white/[0.06] hover:border-white/10 hover:translate-x-0.5 group-data-[collapsible=icon]:hover:translate-x-0 group-data-[collapsible=icon]:justify-center transition-all duration-200"
                    }
                >
                    <Link href={link.href}>
                    {link.isSpecial ? (
                        <div className="flex items-center gap-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-x font-bold">
                            <link.icon className="h-4 w-4 shrink-0 text-primary"/>
                            <span className="truncate group-data-[collapsible=icon]:hidden">{link.label}</span>
                        </div>
                    ) : (
                        <>
                            <link.icon
                              className={
                                isActive
                                  ? "h-4 w-4 shrink-0 text-primary drop-shadow-[0_0_8px_hsl(var(--primary)/0.85)] transition-transform duration-300 scale-105"
                                  : "h-4 w-4 shrink-0 transition-colors duration-200"
                              }
                            />
                            <span className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:hidden">
                              {link.label}
                            </span>
                            {link.isBeta && (
                              <BetaBadge
                                size="xs"
                                className="ml-auto group-data-[collapsible=icon]:hidden"
                              />
                            )}
                        </>
                    )}
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
