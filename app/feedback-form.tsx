"use client";

import { useActionState } from "react";
import { descriptionLimit, titleLimit } from "../lib/validation";
import { createFeedback } from "./actions";

export function FeedbackForm() {
  const [state, action, pending] = useActionState(createFeedback, {
    submitted: 0,
  });

  return (
    <form
      action={action}
      aria-labelledby="form-heading"
      className="feedback-form"
    >
      <div className="fields" key={state.submitted}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            placeholder="A short summary"
            required
            maxLength={titleLimit}
            defaultValue={state.values?.title}
            aria-invalid={Boolean(state.errors?.title)}
            aria-describedby={state.errors?.title ? "title-error" : undefined}
          />
          {state.errors?.title && (
            <p className="error" id="title-error" role="alert">
              {state.errors.title}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="What would you like to change?"
            required
            rows={4}
            maxLength={descriptionLimit}
            defaultValue={state.values?.description}
            aria-invalid={Boolean(state.errors?.description)}
            aria-describedby={
              state.errors?.description ? "description-error" : undefined
            }
          />
          {state.errors?.description && (
            <p className="error" id="description-error" role="alert">
              {state.errors.description}
            </p>
          )}
        </div>
      </div>
      <button className="primary" type="submit" disabled={pending}>
        {pending ? "Adding feedback…" : "Add feedback"}
      </button>
      {state.submitted > 0 && !state.errors && (
        <p className="form-message" role="status">
          Feedback added to Open.
        </p>
      )}
    </form>
  );
}
