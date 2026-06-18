import type { HTMLAttributes, ReactNode } from "react";

export interface SectionTitleProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}

export function SectionTitle({
  title,
  eyebrow,
  description,
  align = "left",
  className = "",
  ...props
}: SectionTitleProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div
      className={`max-w-3xl ${alignment} ${className}`}
      {...props}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-foreground/75 sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default SectionTitle;
