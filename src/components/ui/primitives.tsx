import { type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/* ----------------------------- Container ----------------------------- */
export function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}) {
  return (
    <div
      className={cn(
        "container",
        size === "narrow" && "max-w-3xl",
        size === "wide" && "2xl:max-w-[1480px]",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------ Section ------------------------------ */
type Tone = "cream" | "white" | "sand" | "linen" | "ink";

const toneClasses: Record<Tone, string> = {
  cream: "bg-cream text-ink",
  white: "bg-white text-ink",
  sand: "bg-sand text-ink",
  linen: "bg-linen text-ink",
  ink: "bg-ink text-cream",
};

export function Section({
  children,
  className,
  tone = "cream",
  id,
  spacing = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  id?: string;
  spacing?: "default" | "tight" | "loose" | "none";
}) {
  return (
    <section
      id={id}
      className={cn(
        toneClasses[tone],
        spacing === "default" && "py-20 md:py-28",
        spacing === "tight" && "py-14 md:py-20",
        spacing === "loose" && "py-24 md:py-36",
        className
      )}
    >
      {children}
    </section>
  );
}

/* ------------------------------ Eyebrow ------------------------------ */
export function Eyebrow({
  children,
  className,
  light = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <span className={cn("eyebrow inline-block", light && "text-gold-400", className)}>
      {children}
    </span>
  );
}

/* --------------------------- Ornamental rule -------------------------- */
export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("rule-ornament", className)} aria-hidden="true">
      <span className="text-base leading-none">&#10022;</span>
    </div>
  );
}

/* --------------------------- Section heading -------------------------- */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  as: Tag = "h2",
  className,
  titleClassName,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  as?: ElementType;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start text-left",
        className
      )}
    >
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <Tag
        className={cn(
          "font-serif font-medium leading-[1.08] text-display-sm",
          light ? "text-cream" : "text-ink",
          titleClassName
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            "text-base md:text-lg leading-relaxed max-w-prose2",
            light ? "text-cream/75" : "text-ink-500"
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
