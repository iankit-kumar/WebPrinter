import type { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  hoverable?: boolean;
}

export function Card({
  className = "",
  hoverable = false,
  ...props
}: CardProps) {
  const hoverClasses = hoverable
    ? "transition duration-300 ease-out hover:-translate-y-1 hover:shadow-soft-lg"
    : "";

  return (
    <article
      className={`rounded-design border border-primary/10 bg-white p-6 shadow-soft sm:p-8 ${hoverClasses} ${className}`}
      {...props}
    />
  );
}

export default Card;
