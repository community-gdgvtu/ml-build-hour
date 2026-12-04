import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  blue: "bg-[#e8f0fe] text-[#1967d2]",
  green: "bg-[#e6f4ea] text-[#137333]",
  yellow: "bg-[#fef7e0] text-[#b06000]",
  red: "bg-[#fce8e6] text-[#c5221f]",
  gray: "bg-[#f1f3f4] text-[#5f6368]",
  outline: "bg-white text-[#5f6368] border border-border",
};

export function Badge({
  children,
  tone = "gray",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone] || tones.gray,
        className
      )}
    >
      {children}
    </span>
  );
}

export function statusTone(status: string): keyof typeof tones {
  switch (status) {
    case "upcoming":
      return "blue";
    case "active":
      return "green";
    case "completed":
      return "gray";
    case "approved":
      return "green";
    case "sample":
      return "yellow";
    default:
      return "gray";
  }
}
