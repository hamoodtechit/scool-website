"use client";

import { useId, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Link, usePathname } from "@/i18n/routing";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const aboutLinks = [
  { href: "/about", label: "about_school" },
  { href: "/about/leadership", label: "leadership_messages" },
] as const;

export function AboutNavigation({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const t = useTranslations("Navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const active = pathname === "/about" || pathname.startsWith("/about/");
  const [expanded, setExpanded] = useState(active);
  const submenuId = useId();
  const triggerClass = cn(
    "flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-300 hover:bg-muted/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
    active ? "bg-primary/10 text-primary" : "text-foreground",
  );

  const links = aboutLinks.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-300 hover:bg-muted/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary",
        pathname === href ? "bg-primary/10 text-primary" : "text-foreground",
      )}
    >
      {t(label)}
    </Link>
  ));

  if (mobile) {
    return (
      <div>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={submenuId}
          onClick={() => setExpanded((value) => !value)}
          className={cn(triggerClass, "w-full justify-between text-start")}
        >
          {t("about")}
          <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300", expanded && "rotate-180")} />
        </button>
        <div id={submenuId} hidden={!expanded} className="ms-3 mt-1 space-y-1 border-s border-border ps-3">
          {links}
        </div>
      </div>
    );
  }

  return (
    <DropdownMenu dir={locale === "ar" ? "rtl" : "ltr"}>
      <DropdownMenuTrigger className={triggerClass}>
        {t("about")}
        <ChevronDown aria-hidden="true" className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-56 rounded-2xl border-border/60 bg-card/95 p-2 shadow-xl backdrop-blur-xl">
        {links.map((link) => <DropdownMenuItem key={link.key} asChild>{link}</DropdownMenuItem>)}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
