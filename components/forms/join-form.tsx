"use client";

import { startTransition, useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitJoin, type LeadActionState } from "@/lib/actions/leads";
import { joinFormSchema, type JoinFormValues } from "@/schemas/leads";

const initial: LeadActionState = { status: "idle", message: "" };

export function JoinForm() {
  const [state, formAction, pending] = useActionState(submitJoin, initial);
  const form = useForm<JoinFormValues>({
    resolver: zodResolver(joinFormSchema),
    defaultValues: { name: "", email: "", phone: "", interest: "", message: "" },
  });

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        const data = new FormData();
        data.set("name", values.name);
        data.set("email", values.email);
        data.set("phone", values.phone);
        data.set("interest", values.interest);
        data.set("message", values.message ?? "");
        startTransition(() => formAction(data));
      })}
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
        <Input id="join-interest" className="h-10 rounded-full px-4" {...form.register("interest")} />
        {form.formState.errors.interest ? (
          <p className="text-sm text-destructive">{form.formState.errors.interest.message}</p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="join-message">Anything else</Label>
        <Textarea id="join-message" rows={4} className="rounded-2xl" {...form.register("message")} />
      </div>
      <Button type="submit" disabled={pending} className="h-11 w-full rounded-full px-6 sm:w-auto">
        {pending ? "Submitting…" : "Request to join"}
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
