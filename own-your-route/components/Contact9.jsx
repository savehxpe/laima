"use client";

import { Button, Checkbox, Input, Label, Textarea } from "@relume_io/relume-ui";
import Image from "next/image";
import React, { useState } from "react";
import { WHATSAPP_CHAT } from "../../lib/site.mjs";

export function Contact9() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [terms, setTerms] = useState(false);
  const [status, setStatus] = useState(null);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailValid) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (!terms) {
      setStatus({ type: "error", text: "Please agree to the terms to continue." });
      return;
    }

    const text = [
      "Hi Laima, I want to become a Captain.",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Message: ${form.message}`,
    ].join("\n");

    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "conversion", {
        event_category: "Captain Application",
        event_label: "WhatsApp Form Submit",
      });
    }

    window.open(`${WHATSAPP_CHAT}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setStatus({ type: "success", text: "Opening WhatsApp so you can send your application…" });
  };

  return (
    <section id="apply" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
        <div className="relative min-h-[18rem] overflow-hidden md:min-h-full">
          <Image
            src="/images/customer-tracking.webp"
            alt="Laima Captain tracking a delivery on a phone"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
        <div>
          <div className="mb-6 md:mb-8">
            <p className="mb-3 font-semibold md:mb-4">Apply</p>
            <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Join the fleet
            </h2>
            <p className="md:text-md">
              Tell us about yourself. We&apos;ll be in touch.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
            <div className="grid w-full items-center">
              <Label htmlFor="name" className="mb-2">
                Name
              </Label>
              <Input
                type="text"
                id="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                required
              />
            </div>
            <div className="grid w-full items-center">
              <Label htmlFor="email" className="mb-2">
                Email
              </Label>
              <Input
                type="email"
                id="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="grid w-full items-center">
              <Label htmlFor="message" className="mb-2">
                Message
              </Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Tell us more about your bike, area, and availability"
                className="min-h-[11.25rem] overflow-auto"
                required
              />
            </div>
            <div className="mb-3 flex items-center space-x-2 text-sm md:mb-4">
              <Checkbox
                id="terms"
                checked={terms}
                onCheckedChange={setTerms}
              />
              <Label htmlFor="terms" className="cursor-pointer">
                I agree to terms
              </Label>
            </div>
            {status && (
              <p
                className={`text-sm ${status.type === "error" ? "text-red-600" : "text-green-700"}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            )}
            <div>
              <Button type="submit" title="Send">Send</Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
