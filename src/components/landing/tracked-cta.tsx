"use client";

import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";
import { pushToDataLayer } from "@/lib/analytics";

interface TrackedCtaProps {
  href: string;
  eventName: string;
  location: string;
  planSelected?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  children: React.ReactNode;
}

export function TrackedCta({
  href,
  eventName,
  location,
  planSelected,
  variant = "default",
  size = "lg",
  className,
  children,
}: TrackedCtaProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link
        href={href}
        onClick={() =>
          pushToDataLayer("cta_click", {
            button_name: eventName,
            location,
            ...(planSelected ? { plan_selected: planSelected } : {}),
          })
        }
      >
        {children}
      </Link>
    </Button>
  );
}
