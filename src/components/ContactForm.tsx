"use client";

import { useState } from "react";
import { profile } from "@/data/content";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const inputClass =
  "w-full rounded-sm border border-hairline bg-paper px-3 py-2 text-small text-ink focus:border-primary";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ACCESS_KEY) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", `Portfolio enquiry from ${data.get("name")}`);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-hairline bg-band p-5">
        <p className="text-small font-semibold text-ink">Message sent</p>
        <p className="mt-1 text-small text-body">
          Thanks — I will get back to you shortly. If it is urgent,{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            email me directly
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border border-hairline p-5"
    >
      <p className="text-small font-semibold text-ink">Send a message</p>

      <div>
        <label htmlFor="cf-name" className="mb-1 block text-small font-medium text-ink">
          Name
        </label>
        <input id="cf-name" name="name" type="text" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="cf-email" className="mb-1 block text-small font-medium text-ink">
          Your email
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1 block text-small font-medium text-ink">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          className={inputClass}
        />
      </div>

      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-sm bg-primary px-4 py-2.5 text-small font-medium text-white transition-colors hover:bg-ink disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      {status === "error" && (
        <p className="text-small text-brass">
          That did not go through.{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            Email me directly
          </a>{" "}
          instead.
        </p>
      )}
      {!ACCESS_KEY && (
        <p className="text-small text-body">
          Form backend not configured yet — use the email link above.
        </p>
      )}
    </form>
  );
}
