"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { joinFormSchema, type JoinFormValues } from "@/schemas/leads";

export function JoinForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<JoinFormValues>({
    resolver: zodResolver(joinFormSchema),
    defaultValues: { name: "", email: "", phone: "", interest: "", message: "" },
  });

  const onSubmit = async () => {
    setSubmitting(true);
    // Client-side simulation
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitting(false);
    setSubmitted(true);
    form.reset();
  };

  if (submitted) {
    return (
      <div className="surface-glow rounded-3xl border border-white/10 p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary/20 text-primary">
          <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white">Application Received!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out. A coach will connect with you shortly to schedule your first session.
        </p>
        <Button
          variant="outline"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full"
        >
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="space-y-2">
        <Label htmlFor="join-name">Name</Label>
        <Input id="join-name" autoComplete="name" className="h-10 rounded-full px-4" {...form.register("name")} />
        {form.formState.errors.name ? (
          <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="join-email">Email</Label>
        <Input
          id="join-email"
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
        <Label htmlFor="join-phone">Phone</Label>
        <Input
          id="join-phone"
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
        <Label htmlFor="join-interest">Interest</Label>
        <Input id="join-interest" placeholder="e.g. Boxing, Sparring, Fitness" className="h-10 rounded-full px-4" {...form.register("interest")} />
        {form.formState.errors.interest ? (
          <p className="text-sm text-destructive">{form.formState.errors.interest.message}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="join-message">Anything else</Label>
        <Textarea id="join-message" rows={4} placeholder="Prior experience, goals, preferred timing..." className="rounded-2xl" {...form.register("message")} />
      </div>
      <Button type="submit" disabled={submitting} className="h-11 w-full rounded-full px-6 sm:w-auto">
        {submitting ? "Submitting…" : "Request to join"}
      </Button>
    </form>
  );
}
