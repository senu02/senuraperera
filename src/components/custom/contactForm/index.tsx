"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { contact } from "@/lib/data/site";

const fieldClass =
  "mt-2 block w-full rounded-[12px] border-2 border-[#7f9185] bg-white px-4 py-3 text-[17px] text-bark focus:border-moss focus:outline-none";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  // There is no backend: the form hands a pre-filled message to the visitor's
  // email app. Swap this for a service like Formspree to send it directly.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name"));
    const subject = String(data.get("subject")) || `Message from ${name}`;
    const body = `${data.get("message")}\n\n${name} (${data.get("email")})`;

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[24px] bg-leaf p-6 md:p-10">
      <h2 className="font-display text-[28px] font-bold">Send me a message</h2>
      <p className="mt-2 text-[17px] text-bark-soft">
        This opens in your email app, ready to send.
      </p>

      <div className="mt-7 grid gap-5 md:grid-cols-2">
        <label className="font-semibold">
          Your name
          <input name="name" type="text" autoComplete="name" required className={fieldClass} />
        </label>
        <label className="font-semibold">
          Your email
          <input name="email" type="email" autoComplete="email" required className={fieldClass} />
        </label>
        <label className="font-semibold md:col-span-2">
          Subject <span className="font-normal text-bark-soft">(optional)</span>
          <input name="subject" type="text" className={fieldClass} />
        </label>
        <label className="font-semibold md:col-span-2">
          Message
          <textarea name="message" rows={5} required className={`${fieldClass} resize-y`} />
        </label>
      </div>

      <button type="submit" className="btn btn-green mt-7 w-full cursor-pointer md:w-auto">
        Open in email app
        <Send size={18} aria-hidden="true" />
      </button>
      <p role="status" className="mt-4 text-[17px] text-bark-soft empty:hidden">
        {opened &&
          `Your email app should be open now. If nothing happened, write to ${contact.email}.`}
      </p>
    </form>
  );
}
