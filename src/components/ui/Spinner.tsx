import { cn } from "@/lib/utils";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Spinner({ size = "md", className }: SpinnerProps) {
  const sizeMap = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div
        className={cn(
          sizeMap[size],
          "border-2 border-primary-200 border-t-primary-500 rounded-full animate-spin"
        )}
      />
    </div>
  );
}
