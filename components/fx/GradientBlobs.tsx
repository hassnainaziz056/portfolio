import { cn } from "@/lib/utils";

interface GradientBlobsProps {
  className?: string;
}

export function GradientBlobs({ className }: GradientBlobsProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute -left-32 top-1/4 h-96 w-96 animate-blob rounded-full bg-cyan-500/10 blur-3xl" />
      <div
        className="absolute -right-32 top-1/2 h-[28rem] w-[28rem] animate-blob rounded-full bg-purple-600/10 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-80 w-80 animate-blob rounded-full bg-blue-600/10 blur-3xl"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}
