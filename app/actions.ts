"use server";

import { revalidatePath } from "next/cache";
import { addFeedback, updateStatus } from "../lib/db";
import { parseStatus, validateFeedback } from "../lib/validation";

export type FormState = {
  submitted: number;
  errors?: { title?: string; description?: string };
  values?: { title: string; description: string };
};

export async function createFeedback(
  previous: FormState,
  form: FormData,
): Promise<FormState> {
  const submitted = previous.submitted + 1;
  const feedback = validateFeedback(form);

  if (!feedback.ok) {
    return {
      submitted,
      errors: feedback.errors,
      values: {
        title: String(form.get("title") ?? ""),
        description: String(form.get("description") ?? ""),
      },
    };
  }

  addFeedback(feedback.title, feedback.description);
  revalidatePath("/");
  return { submitted };
}

export async function changeStatus(form: FormData) {
  const rawId = form.get("id");
  const id =
    typeof rawId === "string" && /^\d+$/.test(rawId) ? Number(rawId) : 0;
  const status = parseStatus(form.get("status"));

  if (status && Number.isSafeInteger(id) && id > 0) {
    updateStatus(id, status);
    revalidatePath("/");
  }
}
