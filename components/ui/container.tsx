import type { HTMLAttributes } from "react";

export type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ className = "", ...props }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-goinggly px-5 sm:px-6 lg:px-8 ${className}`}
      {...props}
    />
  );
}

export default Container;
