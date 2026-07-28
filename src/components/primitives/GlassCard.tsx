import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  children,
  hover = true,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6",
        hover &&
          "glass-interactive will-change-transform transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 active:translate-y-0 active:scale-[0.995]",
        className,
      )}
    >
      {children}
    </div>
  );
}
