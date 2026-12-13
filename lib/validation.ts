export type Status = "Open" | "Done";
export type Filter = Status | "All";

export const titleLimit = 80;
export const descriptionLimit = 500;

export function parseStatus(value: unknown): Status | null {
  return value === "Open" || value === "Done" ? value : null;
}

export function parseFilter(value: unknown): Filter {
  return parseStatus(value) ?? "All";
}

export function validateFeedback(form: FormData) {
  const title = form.get("title");
  const description = form.get("description");
  const fields = {
    title: typeof title === "string" ? title.trim() : "",
    description: typeof description === "string" ? description.trim() : "",
  };

  const errors = {
    title: !fields.title
      ? "Enter a title."
      : fields.title.length > titleLimit
        ? "Use 80 characters or fewer for the title."
        : undefined,
    description: !fields.description
      ? "Enter a description."
      : fields.description.length > descriptionLimit
        ? "Use 500 characters or fewer for the description."
        : undefined,
  };

  if (errors.title || errors.description) {
    return { ok: false as const, errors };
  }

  return { ok: true as const, ...fields };
}
