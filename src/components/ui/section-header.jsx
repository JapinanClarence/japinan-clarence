import React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

/**
 * Reusable section header used across sections that need the
 * "big faint background label + /Title" layout, e.g. the Projects section.
 *
 * <SectionHeader
 *   backgroundText="Portfolio"
 *   title="Selected Work"
 *   subtitle="Here are some of the projects I have worked on."
 * />
 */
export function SectionHeader({
  backgroundText,
  title,
  subtitle,
  meta,
  align = "center",
  className,
}) {
  return (
    <div
      className={cn(
        "relative pt-8 pb-2 md:pt-12",
        align === "center" ? "text-center" : "text-start",
        className
      )}
    >
      {backgroundText && (
        // Decorative label: fades in only (no slide) so it doesn't drift
        // away from the title it sits behind.
        <Reveal
          as="span"
          y={0}
          blur={0}
          aria-hidden="true"
          className={cn(
            "pointer-events-none select-none absolute inset-x-0 -top-2 md:-top-6",
            "text-[15vw] md:text-[6.5vw] font-extrabold uppercase tracking-tight leading-none",
            "text-foreground/[0.04] whitespace-nowrap overflow-hidden",
            align === "center" ? "text-center" : "text-start"
          )}
        >
          {backgroundText}
        </Reveal>
      )}

      <div className="relative">
        <Reveal
          className={cn(
            "flex items-baseline gap-3",
            meta && align !== "center" ? "justify-between" : "justify-center",
            align !== "center" && !meta && "justify-start"
          )}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
            <span className="text-muted-foreground/60">/</span>
            {title}
          </h2>
          {meta && (
            <span className="shrink-0 text-sm md:text-base text-muted-foreground">
              {meta}
            </span>
          )}
        </Reveal>
        {subtitle && (
          <Reveal
            as="p"
            delay={0.08}
            className={cn(
              "mt-3 text-sm md:text-base text-muted-foreground text-pretty",
              align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
            )}
          >
            {subtitle}
          </Reveal>
        )}
      </div>
    </div>
  );
}
