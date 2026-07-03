import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn("h-px w-8", align === "center" && "order-2")}
          style={{ background: "var(--gold)" }}
        />
        <span
          className="text-xs font-semibold uppercase tracking-[0.25em]"
          style={{ color: "var(--gold)" }}
        >
          {eyebrow}
        </span>
        <span
          className={cn("h-px w-8", align === "left" && "hidden")}
          style={{ background: "var(--gold)" }}
        />
      </div>
      <h2
        className={cn(
          "font-serif text-3xl leading-tight tracking-tight sm:text-4xl md:text-[2.75rem]",
          light ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg",
            light ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
