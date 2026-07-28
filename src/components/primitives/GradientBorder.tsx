import { cn } from "@/lib/utils";

export function GradientBorder({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "gradient-border rounded-2xl transition-[transform,box-shadow] duration-300 ease-out will-change-transform hover:-translate-y-1.5 active:translate-y-0",
        className,
      )}
    >
      <div className="relative z-[1] h-full rounded-2xl bg-[var(--card-solid)]/80 p-6 backdrop-blur-xl dark:bg-[var(--navy)]/80">
        {children}
      </div>
    </div>
  );
}
