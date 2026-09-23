"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setStatus(null);

    const form = e.currentTarget;

    const formData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({
          type: "success",
          message: "Message sent successfully! We'll get back to you soon.",
        });
        form.reset();
      } else {
        setStatus({
          type: "error",
          message: data.error || "Please check your details and try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-10"
        >
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-500">
              Contact Us
            </p>

            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Let&apos;s Build Something Amazing
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-zinc-600 dark:text-zinc-400">
              Have a project in mind? We&apos;d love to hear from you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mx-auto mt-10 grid max-w-3xl gap-6">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
                className="rounded-xl border border-white/10 bg-white/5 p-4 outline-none transition focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                maxLength={254}
                required
                className="rounded-xl border border-white/10 bg-white/5 p-4 outline-none transition focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium">
                Project Details
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell us about your project..."
                minLength={10}
                maxLength={5000}
                required
                className="resize-y rounded-xl border border-white/10 bg-white/5 p-4 outline-none transition focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <Button
              type="submit"
              variant="premium"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>

            {status && (
              <p
                aria-live="polite"
                className={`text-center text-sm font-medium ${
                  status.type === "success"
                    ? "text-emerald-500"
                    : "text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
