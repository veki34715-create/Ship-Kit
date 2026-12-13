import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  descriptionLimit,
  parseFilter,
  parseStatus,
  titleLimit,
  validateFeedback,
} from "../lib/validation.ts";

function feedback(title: string, description: string) {
  const form = new FormData();
  form.set("title", title);
  form.set("description", description);
  return form;
}

test("trims valid text and accepts text at each limit", () => {
  const title = "t".repeat(titleLimit);
  const description = "d".repeat(descriptionLimit);
  assert.deepEqual(
    validateFeedback(feedback(` ${title} `, ` ${description} `)),
    {
      ok: true,
      title,
      description,
    },
  );
});

test("rejects whitespace, missing values, and uploaded files", () => {
  const form = feedback("   ", "");
  form.set("description", new Blob(["example"]), "description.txt");
  const expected = {
    ok: false,
    errors: { title: "Enter a title.", description: "Enter a description." },
  };
  assert.deepEqual(validateFeedback(form), expected);
  assert.deepEqual(validateFeedback(new FormData()), expected);
});

test("rejects text above both limits", () => {
  assert.deepEqual(
    validateFeedback(
      feedback("t".repeat(titleLimit + 1), "d".repeat(descriptionLimit + 1)),
    ),
    {
      ok: false,
      errors: {
        title: "Use 80 characters or fewer for the title.",
        description: "Use 500 characters or fewer for the description.",
      },
    },
  );
});

test("accepts known statuses and defaults invalid filters to All", () => {
  assert.equal(parseStatus("Open"), "Open");
  assert.equal(parseStatus("Done"), "Done");
  assert.equal(parseStatus("open"), null);
  assert.equal(parseStatus("All"), null);
  assert.equal(parseFilter("Done"), "Done");
  assert.equal(parseFilter(["Open", "Done"]), "All");
  assert.equal(parseFilter(undefined), "All");
});
