"use client";

import React, { createContext, useContext, useState } from "react";

interface ContactModalContextValue {
  openModal: (presetDestination?: string, presetTripType?: string) => void;
  closeModal: () => void;
}

const ContactModalContext = createContext<ContactModalContextValue>({
  openModal: () => {},
  closeModal: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}

const packageOptions = [
  "Family Trip",
  "School Trip",
  "Corporate Trip",
  "Group Tour",
  "Bali Package",
  "Yogyakarta Package",
  "Bandung Package",
  "Dieng & Bromo Package",
];

export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [tripType, setTripType] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const openModal = (presetDestination?: string, presetTripType?: string) => {
    setDestination(presetDestination || "");
    setTripType(presetTripType || "");
    if (presetDestination) {
      setMessage(`Interested in ${presetDestination}${presetTripType ? ` (${presetTripType})` : ""}.`);
    }
    setStatus(null);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          tripType: tripType || "General Inquiry",
          destination,
          groupSize: "",
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Failed to send inquiry." });
      } else {
        setStatus({
          type: "success",
          text: "Thank you! Our Mandiri Pribumi travel team will contact you shortly.",
        });
        setName("");
        setEmail("");
        setPhone("");
        setTripType("");
        setMessage("");
      }
    } catch {
      setStatus({ type: "error", text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ContactModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mp-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Green Info Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#469E73] p-8 text-white md:col-span-5 md:p-10">
              <div className="relative z-10">
                <h2
                  id="mp-modal-title"
                  className="text-[36px] font-bold leading-[1.12] tracking-tight md:text-[44px]"
                >
                  Let&apos;s start your journey!
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-white/95 md:text-[15px]">
                  Tell us what kind of trip you&apos;re planning. Our team would love to
                  help.
                </p>

                <div className="mt-8 space-y-5 text-[12px] leading-relaxed text-white/90">
                  <div>
                    <p className="font-semibold text-white">Bandung</p>
                    <p className="mt-0.5">
                      Menara Rajawali 26th Floor, Mega Kuningan, Jakarta, Indonesia 12950
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Semarang</p>
                    <p className="mt-0.5">
                      Menara Rajawali 26th Floor, Mega Kuningan, Jakarta, Indonesia 12950
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom-right pixel mosaic decoration */}
              <div
                className="pointer-events-none absolute bottom-0 right-0 grid grid-cols-4 gap-0"
                aria-hidden="true"
              >
                <div className="h-11 w-11" />
                <div className="h-11 w-11" />
                <div className="h-11 w-11" />
                <div className="h-11 w-11 bg-[#FDB927] rounded-tl-xl rounded-bl-xl" />

                <div className="h-11 w-11" />
                <div className="h-11 w-11" />
                <div className="h-11 w-11 bg-[#FE4445] rounded-tl-xl" />
                <div className="h-11 w-11" />

                <div className="h-11 w-11" />
                <div className="h-11 w-11" />
                <div className="h-11 w-11" />
                <div className="h-11 w-11 bg-[#FE4445] rounded-tl-xl" />

                <div className="h-11 w-11 bg-white rounded-tr-xl" />
                <div className="h-11 w-11 bg-white" />
                <div className="h-11 w-11" />
                <div className="h-11 w-11 bg-white rounded-tl-xl" />
              </div>
            </div>

            {/* Right White Form Panel */}
            <div className="relative bg-white p-8 md:col-span-7 md:p-10">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close registration popup"
                className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E0E0E0] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111]"
              >
                ✕
              </button>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#111111]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full rounded-full border border-[#D4D4D4] px-5 py-3 text-[13px] text-[#111111] placeholder:text-[#999999] outline-none transition-colors focus:border-[#469E73]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#111111]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="hello@brand.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full rounded-full border border-[#D4D4D4] px-5 py-3 text-[13px] text-[#111111] placeholder:text-[#999999] outline-none transition-colors focus:border-[#469E73]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#111111]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Your Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full rounded-full border border-[#D4D4D4] px-5 py-3 text-[13px] text-[#111111] placeholder:text-[#999999] outline-none transition-colors focus:border-[#469E73]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#111111]">
                      Travel Interest
                    </label>
                    <select
                      value={tripType}
                      onChange={(e) => setTripType(e.target.value)}
                      className="mt-2 w-full rounded-full border border-[#D4D4D4] bg-white px-5 py-3 text-[13px] text-[#111111] outline-none transition-colors focus:border-[#469E73]"
                    >
                      <option value="">Select Package</option>
                      {packageOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#111111]">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us your need"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full resize-none rounded-2xl border border-[#D4D4D4] p-4 text-[13px] text-[#111111] placeholder:text-[#999999] outline-none transition-colors focus:border-[#469E73]"
                  />
                </div>

                {status && (
                  <p
                    className={`rounded-xl px-4 py-2.5 text-[13px] ${
                      status.type === "success"
                        ? "bg-[#E9F7EF] text-[#1E7E48]"
                        : "bg-[#FFF0F0] text-[#D12C2D]"
                    }`}
                  >
                    {status.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#FE4445] py-3.5 text-[14px] font-semibold text-white shadow-sm transition-all hover:bg-[#E63738] active:scale-[0.99] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </ContactModalContext.Provider>
  );
}
