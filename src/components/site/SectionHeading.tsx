import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-8 md:mb-10 ${
        align === "center" ? "md:flex-col md:items-center text-center" : ""
      }`}
    >
      <div className={align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"}>
        {eyebrow && (
          <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold mb-3">
            {eyebrow}
          </div>
        )}
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground text-balance">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base text-muted-foreground text-balance">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
