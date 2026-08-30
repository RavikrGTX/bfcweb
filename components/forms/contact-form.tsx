"use client";

import { startTransition, useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact, type LeadActionState } from "@/lib/actions/leads";
import { contactFormSchema, type ContactFormValues } from "@/schemas/leads";

const initial: LeadActionState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initial);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  });

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        const data = new FormData();
        data.set("name", values.name);
        data.set("email", values.email);
        data.set("phone", values.phone ?? "");
        data.set("message", values.message);
        startTransition(() => formAction(data));
      })}
    >
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" autoComplete="name" className="h-10 rounded-full px-4" {...form.register("name")} />
        {form.formState.errors.name ? (
          <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          className="h-10 rounded-full px-4"
          {...form.register("email")}
        />
        {form.formState.errors.email ? (
          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          autoComplete="tel"
          className="h-10 rounded-full px-4"
          {...form.register("phone")}
        />
        {form.formState.errors.phone ? (
          <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" rows={5} className="rounded-2xl" {...form.register("message")} />
        {form.formState.errors.message ? (
          <p className="text-sm text-destructive">{form.formState.errors.message.message}</p>
        ) : null}
      </div>
      <Button type="submit" disabled={pending} className="h-11 w-full rounded-full px-6 sm:w-auto">
        {pending ? "Sending…" : "Send message"}
      </Button>
      {state.status !== "idle" ? (
        <p
          role="status"
          className={
            state.status === "error" ? "text-sm text-destructive" : "text-sm text-[#c8c8c8]"
          }
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
