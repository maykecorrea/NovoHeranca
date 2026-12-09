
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

type LinkItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  exact?: boolean;
  mobileOnly?: boolean;
  desktopOnly?: boolean;
  isSpecial?: boolean;
};

const links: LinkItem[] = [
  { href: "/dashboard", label: "Painel", icon: PanelLeft, exact: true },
  { href: "/dashboard/memories", label: "Memórias", icon: Archive },
  { href: "/dashboard/gravador", label: "Gravar Recordação", icon: Camera, desktopOnly: true },
  { href: "/dashboard/mobile-record", label: "Gravação Celular", icon: Smartphone, mobileOnly: true },
  { href: "/dashboard/calendar", label: "Agendamentos", icon: CalendarClock },
  { href: "/dashboard/recipients", label: "Herdeiros Digitais", icon: Users },
  { href: "/dashboard/avatar-digital", label: "Avatar Digital (Clone)", icon: Bot },
  { href: "/dashboard/arvore-genealogica", label: "Árvore Genealógica", icon: TreePine },
  { href: "/dashboard/avatar-chat", label: "Chat com Avatares", icon: MessageCircle },
  { href: "/dashboard/circulo-familiar", label: "Círculo Familiar", icon: HeartHandshake },
  { href: "/dashboard/integracoes", label: "WhatsApp & APIs IA", icon: Plug },
  { href: "/dashboard/settings", label: "Configurações", icon: Settings },
  { href: "/dashboard/2factor", label: "2Factor", icon: ShieldCheck },
  { href: "/dashboard/subscription", label: "Assinatura", icon: Shield },
  { href: "/dashboard/share", label: "Indique e Ganhe", icon: Gift, isSpecial: true },
];

export function NavLinks() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar(); // Usar o hook para controlar o menu mobile
  const isMobile = useIsMobile();

  return (
    <SidebarMenu>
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
                    tooltip={{ children: link.label }}
                    onClick={() => setOpenMobile(false)}
                    className={
                      isActive
                        ? "relative overflow-hidden rounded-xl border border-primary/45 bg-gradient-to-r from-primary/25 via-primary/15 to-sky-500/5 text-white font-semibold shadow-[0_0_20px_-4px_hsl(var(--primary)/0.65)] ring-1 ring-primary/30 transition-all duration-300 before:content-[''] before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-1 before:rounded-full before:bg-primary before:shadow-[0_0_12px_hsl(var(--primary))]"
                        : "rounded-xl border border-transparent text-sidebar-foreground/80 hover:text-white hover:bg-white/[0.06] hover:border-white/10 hover:translate-x-0.5 transition-all duration-200"
                    }
                >
                    <Link href={link.href}>
                    {link.isSpecial ? (
                        <div className="flex items-center gap-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-x font-bold">
                            <link.icon className="text-primary"/>
                            <span>{link.label}</span>
                        </div>
                    ) : (
                        <>
                            <link.icon
                              className={
                                isActive
                                  ? "text-primary drop-shadow-[0_0_8px_hsl(var(--primary)/0.85)] transition-transform duration-300 scale-110"
                                  : "transition-colors duration-200"
                              }
                            />
                            <span>{link.label}</span>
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
