import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "default" | "narrow" | "wide" | "full";
};

const sizeMap: Record<NonNullable<ContainerProps["size"]>, string> = {
  default: "max-w-[1440px] px-6 md:px-10 lg:px-16",
  narrow: "max-w-[960px] px-6 md:px-10",
  wide: "max-w-[1680px] px-6 md:px-10 lg:px-16",
  full: "px-0",
};

export function Container({
  className,
  size = "default",
  ...props
}: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full", sizeMap[size], className)} {...props} />
  );
}
