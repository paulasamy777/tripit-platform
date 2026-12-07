"use client";

import {
  useId,
  useRef,
  type FormEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "~/components/ui/Button";
import { DESTINATIONS } from "~/data/tripit";
import { useModalA11y } from "~/hooks/useModalA11y";
import { buildInquiryMessage } from "~/lib/inquiry";
import { EASE_EDITORIAL } from "~/lib/motion";
import { whatsappLink } from "~/lib/site";

const FIELD_CLASS =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-surface-base px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow focus:outline-none";

const CUSTOM_DESTINATION = "Custom destination";

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
}

function Field({ label, htmlFor, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="text-ink-secondary block text-xs font-medium"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={FIELD_CLASS} />;
}

interface TripInquiryModalProps {
  open: boolean;
  onClose: () => void;
}

export function TripInquiryModal({ open, onClose }: TripInquiryModalProps) {
  const uid = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const id = (name: string) => `${uid}-${name}`;

  useModalA11y(open, onClose, panelRef);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "");

    const message = buildInquiryMessage({
      school: read("school"),
      groupSize: read("groupSize"),
      destination: read("destination"),
      preferredDates: read("preferredDates"),
    });

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="bg-surface-base/80 absolute inset-0 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={id("title")}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="bg-surface-elevated text-ink-primary relative z-10 max-h-full w-full max-w-md overflow-y-auto rounded-3xl border border-white/15 p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-brand-yellow font-mono text-[10px] tracking-[0.22em] uppercase">
                  Request a trip
                </p>
                <h3
                  id={id("title")}
                  className="font-display mt-1.5 text-2xl font-bold tracking-tight"
                >
                  Tell us about your class.
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="text-ink-soft focus-visible:ring-brand-yellow flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:outline-none"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-ink-muted mt-2 text-xs leading-relaxed">
              A trip planner usually replies within 30 minutes on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <Field label="School name" htmlFor={id("school")}>
                <TextInput
                  id={id("school")}
                  name="school"
                  type="text"
                  required
                  autoComplete="organization"
                  placeholder="e.g., MES, CES, HAYAH..."
                  data-autofocus
                />
              </Field>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Group size" htmlFor={id("size")}>
                  <TextInput
                    id={id("size")}
                    name="groupSize"
                    type="number"
                    inputMode="numeric"
                    min={10}
                    max={1000}
                    required
                    placeholder="e.g., 120"
                  />
                </Field>

                <Field label="Destination" htmlFor={id("destination")}>
                  <select
                    id={id("destination")}
                    name="destination"
                    defaultValue={DESTINATIONS[0]?.name}
                    className={FIELD_CLASS}
                  >
                    {DESTINATIONS.map((dest) => (
                      <option key={dest.id} value={dest.name}>
                        {dest.name}
                      </option>
                    ))}
                    <option value={CUSTOM_DESTINATION}>Something new</option>
                  </select>
                </Field>
              </div>

              <Field label="Preferred dates" htmlFor={id("dates")}>
                <TextInput
                  id={id("dates")}
                  name="preferredDates"
                  type="text"
                  placeholder="e.g., Mid-March or Spring break"
                />
              </Field>

              <div className="pt-2">
                <Button type="submit" size="lg" className="group w-full">
                  <span>Continue on WhatsApp</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
