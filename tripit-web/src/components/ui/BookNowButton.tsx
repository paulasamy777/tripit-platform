"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { BookTripModal } from "~/components/ui/BookTripModal";
import {
  buttonStyles,
  type ButtonSize,
  type ButtonVariant,
} from "~/components/ui/button-styles";
import type { LeavingSoonTrip } from "~/types/tripit";

interface BookNowButtonProps {
  trips: readonly LeavingSoonTrip[];
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function BookNowButton({
  trips,
  label = "Book & pay online",
  variant = "outline-light",
  size = "lg",
  className,
}: BookNowButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={buttonStyles({ variant, size, className })}
      >
        <CreditCard className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </button>

      <BookTripModal open={open} onClose={() => setOpen(false)} trips={trips} />
    </>
  );
}
