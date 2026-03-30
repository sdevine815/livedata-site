"use client";

import { useState } from "react";
import Link from "next/link";

export default function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: "",
    useful: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00d4aa" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h2 className="mb-2 text-2xl font-bold text-foreground">Thank You!</h2>
          <p className="mb-6 text-muted">
            Your feedback helps us improve the platform and better serve the global community.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-accent/10 px-4 py-2 text-sm font-medium text-accent hover:bg-accent/20 transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-accent transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 12L6 8l4-4" />
            </svg>
            Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Share Your Feedback</h1>
          <p className="mt-3 text-muted leading-relaxed">
            Help us understand how this platform serves you. Your feedback directly informs how we
            present and visualize global health data.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2.5 text-sm text-foreground placeholder-muted/50 outline-none transition-colors focus:border-accent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                Email (optional)
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2.5 text-sm text-foreground placeholder-muted/50 outline-none transition-colors focus:border-accent"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="rating" className="mb-2 block text-sm font-medium text-foreground">
              How would you rate this platform overall?
            </label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
            >
              <option value="">Select a rating</option>
              <option value="5">Excellent — Very informative and well-designed</option>
              <option value="4">Good — Useful data and clear presentation</option>
              <option value="3">Average — Some useful content</option>
              <option value="2">Below Average — Needs improvement</option>
              <option value="1">Poor — Not helpful</option>
            </select>
          </div>

          <div>
            <label htmlFor="useful" className="mb-2 block text-sm font-medium text-foreground">
              Did the live data help you understand SDG 3 better?
            </label>
            <select
              id="useful"
              name="useful"
              value={formData.useful}
              onChange={handleChange}
              className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
            >
              <option value="">Select an answer</option>
              <option value="yes-greatly">Yes, significantly more than static reports</option>
              <option value="yes-somewhat">Yes, somewhat helpful</option>
              <option value="neutral">Neutral — about the same as other formats</option>
              <option value="no">No — I prefer traditional reports</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
              Additional Feedback or Suggestions
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2.5 text-sm text-foreground placeholder-muted/50 outline-none transition-colors focus:border-accent resize-none"
              placeholder="What did you find most useful? What could be improved? Any features you'd like to see?"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent/90"
          >
            Submit Feedback
          </button>
        </form>

        {/* KPI Context */}
        <div className="mt-10 rounded-xl border border-card-border bg-card-bg p-6">
          <h3 className="mb-3 text-sm font-semibold text-foreground">How We Measure Success</h3>
          <div className="space-y-3 text-sm text-muted">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-block h-4 w-4 shrink-0 rounded bg-accent/10 text-center text-xs leading-4 text-accent">1</span>
              <p><strong className="text-foreground">Platform Traffic</strong> — Monthly unique visits and geographic reach to measure global awareness.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-block h-4 w-4 shrink-0 rounded bg-accent/10 text-center text-xs leading-4 text-accent">2</span>
              <p><strong className="text-foreground">User Interaction</strong> — Time spent on target pages and engagement with charts and data.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-block h-4 w-4 shrink-0 rounded bg-accent/10 text-center text-xs leading-4 text-accent">3</span>
              <p><strong className="text-foreground">Feedback Quality</strong> — Your responses here directly help us improve the platform.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
