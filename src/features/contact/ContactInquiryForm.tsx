"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface InquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  travelWindow: string;
  guests: string;
  nilePreference: string;
  notes: string;
}

const INITIAL_STATE: InquiryFormState = {
  fullName: "",
  email: "",
  phone: "",
  travelWindow: "",
  guests: "2 Guests (Couple)",
  nilePreference: "Luxury Nile Dahabiya (Intimate Sailing)",
  notes: "",
};

export function ContactInquiryForm() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-gold/35 bg-alabaster p-10 text-center sm:p-14">
        <CheckCircle2
          className="mx-auto h-10 w-10 text-gold"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
          Inquiry Received
        </p>
        <h3 className="mt-2 font-serif text-3xl font-light text-nile">
          Thank You, {form.fullName || "Traveler"}.
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed text-muted">
          Our Cairo journey director has received your preferences for{" "}
          <span className="text-nile">{form.guests}</span> and will respond to{" "}
          <span className="text-nile">{form.email}</span> within 24 hours with a
          bespoke 10-day proposal.
        </p>
        <div className="mt-8">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setForm(INITIAL_STATE);
              setSubmitted(false);
            }}
          >
            Submit Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-gold/30 bg-alabaster p-8 sm:p-10"
    >
      <div className="border-b border-gold/20 pb-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
          Bespoke Proposal Request
        </p>
        <h2 className="mt-2 font-serif text-3xl font-light text-nile">
          Tell Us About Your Journey
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g. Eleanor Vance"
            className="mt-2 w-full border border-gold/35 bg-ivory px-4 py-3 text-sm text-nile placeholder:text-muted/60 focus:border-nile focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@domain.com"
            className="mt-2 w-full border border-gold/35 bg-ivory px-4 py-3 text-sm text-nile placeholder:text-muted/60 focus:border-nile focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            Telephone or WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 / +44 / +41 ..."
            className="mt-2 w-full border border-gold/35 bg-ivory px-4 py-3 text-sm text-nile placeholder:text-muted/60 focus:border-nile focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="travelWindow"
            className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            Preferred Travel Month / Dates
          </label>
          <input
            id="travelWindow"
            name="travelWindow"
            type="text"
            value={form.travelWindow}
            onChange={(e) => setForm({ ...form, travelWindow: e.target.value })}
            placeholder="e.g. October 2027 (Flexible ±3 days)"
            className="mt-2 w-full border border-gold/35 bg-ivory px-4 py-3 text-sm text-nile placeholder:text-muted/60 focus:border-nile focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="guests"
            className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            Party Size
          </label>
          <select
            id="guests"
            name="guests"
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className="mt-2 w-full border border-gold/35 bg-ivory px-4 py-3 text-sm text-nile focus:border-nile focus:outline-none"
          >
            <option>1 Guest (Solo Private)</option>
            <option>2 Guests (Couple)</option>
            <option>3–4 Guests (Family / Friends)</option>
            <option>5–8 Guests (Private Group / Charter)</option>
            <option>9+ Guests (Full Dahabiya Charter)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="nilePreference"
            className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
          >
            Nile Vessel Preference
          </label>
          <select
            id="nilePreference"
            name="nilePreference"
            value={form.nilePreference}
            onChange={(e) =>
              setForm({ ...form, nilePreference: e.target.value })
            }
            className="mt-2 w-full border border-gold/35 bg-ivory px-4 py-3 text-sm text-nile focus:border-nile focus:outline-none"
          >
            <option>Luxury Nile Dahabiya (Intimate Sailing)</option>
            <option>Private Full-Vessel Dahabiya Charter</option>
            <option>Boutique Five-Star Nile River Cruiser</option>
            <option>Undecided — Please Advise</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-[10px] font-medium uppercase tracking-[0.2em] text-muted"
        >
          Interests, Private Access Requests, or Extensions
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Share any special occasions, after-hours Giza requests, dietary preferences, or Red Sea / Siwa extensions..."
          className="mt-2 w-full border border-gold/35 bg-ivory px-4 py-3 text-sm text-nile placeholder:text-muted/60 focus:border-nile focus:outline-none"
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <p className="text-xs font-light text-muted">
          Discreet handling guaranteed. Response within 24 hours.
        </p>
        <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
          Request Private Proposal
        </Button>
      </div>
    </form>
  );
}
