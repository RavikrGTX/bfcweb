"use server";

import { contactFormSchema, joinFormSchema } from "@/schemas/leads";

export type LeadActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitContact(
  _prev: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const parsed = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Check the form and try again.",
    };
  }

  console.info("Contact enquiry (delivery not wired)", {
    name: parsed.data.name,
    email: parsed.data.email,
  });

  return {
    status: "success",
    message: "Thanks. The gym will follow up once enquiry delivery is connected.",
  };
}

export async function submitJoin(
  _prev: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const parsed = joinFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    interest: formData.get("interest"),
    message: formData.get("message") || "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Check the form and try again.",
    };
  }

  console.info("Join enquiry (delivery not wired)", {
    name: parsed.data.name,
    email: parsed.data.email,
    interest: parsed.data.interest,
  });

  return {
    status: "success",
    message: "Thanks. A coach will reach out once enquiry delivery is connected.",
  };
}
