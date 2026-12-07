import { padIndex } from "~/lib/format";
import { cn } from "~/lib/cn";

interface SectionEyebrowProps {
  /** 1-based section number, rendered as "01". */
  index: number;
  label: string;
  className?: string;
}

export function SectionEyebrow({
  index,
  label,
  className,
}: SectionEyebrowProps) {
  return (
    <p
      className={cn(
        "text-ink-subtle font-mono text-[11px] font-medium tracking-[0.22em] uppercase",
        className,
      )}
    >
      {padIndex(index)} · {label}
    </p>
  );
}
