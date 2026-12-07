"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/Button";
import { TripInquiryModal } from "~/components/ui/TripInquiryModal";

/**
 * Owns the modal's open state so the section around it can stay a Server
 * Component — only this small leaf ships JavaScript.
 */
export function RequestTripButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="dark"
        size="lg"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group"
      >
        <span>Request a trip</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Button>

      <TripInquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
