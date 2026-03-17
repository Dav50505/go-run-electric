"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import { contactFormDefaults, type ContactFormValues, type ServiceType } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

const serviceTypeOptions: readonly ServiceType[] = [
  "Residential",
  "Commercial",
  "Industrial",
  "Not sure",
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function hasMinimumPhoneDigits(value: string) {
  return value.replace(/\D/g, "").length >= 7;
}

export default function ContactForm() {
  const [submitState, setSubmitState] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: contactFormDefaults,
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitState(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          phoneNumber: values.phoneNumber.trim(),
          emailAddress: values.emailAddress.trim(),
          serviceType: values.serviceType,
          projectDescription: values.projectDescription.trim(),
        }),
      });

      const data: unknown = await response.json().catch(() => null);
      const success =
        typeof data === "object" &&
        data !== null &&
        "success" in data &&
        data.success === true;
      const devFallback =
        typeof data === "object" &&
        data !== null &&
        "devFallback" in data &&
        data.devFallback === true;

      if (!response.ok || !success) {
        throw new Error("Contact request failed");
      }

      reset(contactFormDefaults);
      setSubmitState({
        type: "success",
        message: devFallback
          ? "Thanks! Your estimate request was captured in development mode."
          : "Thanks! Stan will be in touch within a few hours.",
      });
    } catch {
      setSubmitState({
        type: "error",
        message: `Something went wrong. Please call us directly at ${siteConfig.phoneDisplay}.`,
      });
    }
  });

  return (
    <div className="rounded-[2rem] bg-white p-7 shadow-[0_20px_50px_rgba(28,31,20,0.08)] sm:p-8">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-brand-muted">
          Free Estimate Form
        </p>
        <h2 className="mt-3 text-3xl text-brand-dark sm:text-4xl">
          Tell us about your project
        </h2>
        <p className="mt-4 text-base leading-7 text-brand-muted">
          Share a few details and Go-Run Electric will follow up with the right next
          steps for your residential, commercial, or industrial electrical work.
        </p>
      </div>

      <form className="mt-8 space-y-6" noValidate onSubmit={onSubmit}>
        {submitState ? (
          <div
            className={[
              "rounded-2xl border px-4 py-3 text-sm leading-6",
              submitState.type === "success"
                ? "border-brand-lime/40 bg-brand-lime/15 text-brand-dark"
                : "border-red-200 bg-red-50 text-red-700",
            ].join(" ")}
          >
            {submitState.message}
          </div>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="fullName"
              className="text-sm font-medium uppercase tracking-[0.18em] text-brand-dark"
            >
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              className="mt-2 w-full rounded-2xl border border-brand-green/15 bg-brand-light/70 px-4 py-3 text-base text-brand-dark outline-none transition focus:border-brand-green focus:bg-white"
              {...register("fullName", {
                required: "Please enter your full name.",
                validate: (value) =>
                  value.trim().length >= 2 || "Name must be at least 2 characters.",
              })}
            />
            {errors.fullName ? (
              <p className="mt-2 text-sm text-red-700">{errors.fullName.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="phoneNumber"
              className="text-sm font-medium uppercase tracking-[0.18em] text-brand-dark"
            >
              Phone Number
            </label>
            <input
              id="phoneNumber"
              type="tel"
              autoComplete="tel"
              className="mt-2 w-full rounded-2xl border border-brand-green/15 bg-brand-light/70 px-4 py-3 text-base text-brand-dark outline-none transition focus:border-brand-green focus:bg-white"
              {...register("phoneNumber", {
                required: "Please enter a phone number.",
                validate: (value) =>
                  hasMinimumPhoneDigits(value) ||
                  "Please enter a valid phone number.",
              })}
            />
            {errors.phoneNumber ? (
              <p className="mt-2 text-sm text-red-700">{errors.phoneNumber.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="emailAddress"
              className="text-sm font-medium uppercase tracking-[0.18em] text-brand-dark"
            >
              Email Address
            </label>
            <input
              id="emailAddress"
              type="email"
              autoComplete="email"
              className="mt-2 w-full rounded-2xl border border-brand-green/15 bg-brand-light/70 px-4 py-3 text-base text-brand-dark outline-none transition focus:border-brand-green focus:bg-white"
              {...register("emailAddress", {
                validate: (value) =>
                  value.trim() === "" ||
                  emailPattern.test(value.trim()) ||
                  "Please enter a valid email address.",
              })}
            />
            {errors.emailAddress ? (
              <p className="mt-2 text-sm text-red-700">
                {errors.emailAddress.message}
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="serviceType"
              className="text-sm font-medium uppercase tracking-[0.18em] text-brand-dark"
            >
              Service Type
            </label>
            <select
              id="serviceType"
              className="mt-2 w-full rounded-2xl border border-brand-green/15 bg-brand-light/70 px-4 py-3 text-base text-brand-dark outline-none transition focus:border-brand-green focus:bg-white"
              {...register("serviceType", {
                required: "Please choose the type of electrical work you need.",
                validate: (value) =>
                  serviceTypeOptions.includes(value as ServiceType) ||
                  "Please choose a valid service type.",
              })}
            >
              <option value="">Select a service type</option>
              {serviceTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.serviceType ? (
              <p className="mt-2 text-sm text-red-700">{errors.serviceType.message}</p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="projectDescription"
              className="text-sm font-medium uppercase tracking-[0.18em] text-brand-dark"
            >
              Describe your project
            </label>
            <textarea
              id="projectDescription"
              rows={6}
              className="mt-2 w-full rounded-[1.5rem] border border-brand-green/15 bg-brand-light/70 px-4 py-3 text-base text-brand-dark outline-none transition focus:border-brand-green focus:bg-white"
              {...register("projectDescription", {
                required: "Please tell us a bit about the project.",
                validate: (value) =>
                  value.trim().length >= 10 ||
                  "Project description must be at least 10 characters.",
              })}
            />
            {errors.projectDescription ? (
              <p className="mt-2 text-sm text-red-700">
                {errors.projectDescription.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-brand-muted">
            Prefer to talk now? Call{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-semibold text-brand-green underline-offset-4 hover:underline"
            >
              {siteConfig.phoneDisplay}
            </a>
            .
          </p>

          <Button
            type="submit"
            size="lg"
            className="min-w-64"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span
                  aria-hidden="true"
                  className="mr-3 inline-block h-4 w-4 animate-spin rounded-full border-2 border-brand-dark/30 border-t-brand-dark"
                />
                Sending Request...
              </>
            ) : (
              "Request a Free Estimate"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
