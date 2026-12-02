"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
];

export function SiteNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <nav aria-label="Main navigation" className="hidden md:block md:w-auto">
        <ul className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          {navigationItems.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`inline-flex min-h-10 items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground active:scale-[0.98] active:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  pathname === href
                    ? "bg-primary text-white"
                    : "text-muted-foreground visited:text-primary/80"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="relative size-10 md:hidden"
            />
          }
        >
          <Menu
            aria-hidden="true"
            className={`absolute size-5 transition-[opacity,transform,filter] duration-200 [transition-timing-function:cubic-bezier(0.2,0,0,1)] ${open ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"}`}
          />
          <X
            aria-hidden="true"
            className={`absolute size-5 transition-[opacity,transform,filter] duration-200 [transition-timing-function:cubic-bezier(0.2,0,0,1)] ${open ? "scale-100 opacity-100 blur-0" : "scale-[0.25] opacity-0 blur-[4px]"}`}
          />
        </SheetTrigger>
        <SheetContent side="right" className="w-full border-l-0 px-6 pt-16 sm:max-w-none md:hidden">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation menu</SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-2">
              {navigationItems.map(({ href, label }, index) => (
                <li
                  key={href}
                  style={{ transitionDelay: `${index * 70}ms` }}
                  className="animate-in fade-in slide-in-from-right-2 duration-300"
                >
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-12 items-center rounded-lg px-4 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground active:scale-[0.98] active:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      pathname === href
                        ? "bg-primary text-white"
                        : "text-muted-foreground visited:text-primary/80"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
