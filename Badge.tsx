import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "neutral" | "warning" | "success";
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  const tones = {
    neutral: "border-white/15 bg-white/[0.04] text-[#F6F1E8]",
    warning: "border-[#D6B15E]/60 bg-[#D6B15E]/10 text-[#E7C66A]",
    success: "border-[#8ab38a]/60 bg-[#8ab38a]/10 text-[#bfe6bf]"
  };

  return (
    <span className={`inline-flex min-h-7 items-center rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
