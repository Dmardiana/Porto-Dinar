"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Mail, Send } from "lucide-react";
import { type FormEvent, useState } from "react";

import { SectionHeading } from "@/components/section-heading";

interface FormFields {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormFields, string>>;

const initialFields: FormFields = { name: "", email: "", message: "" };

export function Contact() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (fields.name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(fields.email)) nextErrors.email = "Use a valid email.";
    if (fields.message.trim().length < 12) {
      nextErrors.message = "Tell me a little more about the project.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (validate()) {
      setSubmitted(true);
      setFields(initialFields);
    }
  };

  return (
    <section id="contact" className="section-shell pb-12">
      <SectionHeading
        eyebrow="05 / Contact"
        title="Have a hard problem worth solving?"
        description="Tell me what you are building, where it is stuck, and what a great outcome looks like. Let’s make the next version real."
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 lg:p-10"
      >
        <div className="absolute -right-32 -top-32 size-80 rounded-full bg-cyan-400/10 blur-[100px]" />
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="relative flex flex-col justify-between">
            <div>
              <span className="grid size-12 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                <Mail className="size-5" />
              </span>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight text-white">
                Start a conversation.
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-400">
                Whether it is a product idea, architecture challenge, or collaboration,
                my inbox is open.
              </p>
            </div>
            <a
              href="mailto:sc.mardiana2004@gmail.com"
              className="group mt-10 inline-flex items-center gap-2 text-sm text-zinc-300 transition hover:text-cyan-200"
            >
              sc.mardiana2004@gmail.com
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {submitted ? (
            <div className="grid min-h-[390px] place-items-center rounded-3xl border border-emerald-300/15 bg-emerald-300/[0.04] p-8 text-center">
              <div>
                <span className="mx-auto grid size-14 place-items-center rounded-full border border-emerald-300/25 bg-emerald-300/10 text-emerald-200">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">Message ready.</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-400">
                  Thanks for reaching out. Connect through the direct email link to send
                  your message to Dinar.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-medium text-cyan-200 hover:text-cyan-100"
                >
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Your name"
                name="name"
                placeholder="Ada Lovelace"
                value={fields.name}
                error={errors.name}
                onChange={(value) => setFields((current) => ({ ...current, name: value }))}
              />
              <Field
                label="Email address"
                name="email"
                type="email"
                placeholder="ada@example.com"
                value={fields.email}
                error={errors.email}
                onChange={(value) => setFields((current) => ({ ...current, email: value }))}
              />
              <Field
                label="What are we building?"
                name="message"
                placeholder="A quick outline of the problem, idea, or opportunity..."
                value={fields.message}
                error={errors.message}
                onChange={(value) =>
                  setFields((current) => ({ ...current, message: value }))
                }
                multiline
                className="sm:col-span-2"
              />
              <button
                type="submit"
                className="group mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-5 text-sm font-semibold text-zinc-950 transition hover:brightness-110 sm:col-span-2 sm:justify-self-end"
              >
                Send message
                <Send className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </form>
          )}
        </div>
      </motion.div>

      <footer className="mt-14 flex flex-col gap-5 border-t border-white/[0.07] pt-7 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Dinar Mardiana. Engineered with intention.</p>
        <div className="flex gap-5">
          <a href="#home" className="transition hover:text-zinc-300">Back to top</a>
          <a
            href="https://github.com/Dmardiana"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-zinc-300"
          >
            GitHub
          </a>
        </div>
      </footer>
    </section>
  );
}

interface FieldProps {
  label: string;
  name: keyof FormFields;
  value: string;
  placeholder: string;
  error?: string;
  type?: string;
  multiline?: boolean;
  className?: string;
  onChange: (value: string) => void;
}

function Field({
  label,
  name,
  value,
  placeholder,
  error,
  type = "text",
  multiline = false,
  className,
  onChange,
}: FieldProps) {
  const sharedProps = {
    id: name,
    name,
    value,
    placeholder,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => onChange(event.target.value),
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${name}-error` : undefined,
    className:
      "w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-cyan-300/40 focus:ring-4 focus:ring-cyan-300/5",
  };

  return (
    <label className={className}>
      <span className="mb-2 block text-xs font-medium text-zinc-400">{label}</span>
      {multiline ? (
        <textarea {...sharedProps} rows={6} />
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {error && (
        <span id={`${name}-error`} className="mt-2 block text-xs text-rose-300">
          {error}
        </span>
      )}
    </label>
  );
}
