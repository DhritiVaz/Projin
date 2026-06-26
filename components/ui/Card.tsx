import { type HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-bg rounded-md p-5 ${className}`}
      {...props}
    />
  );
}
