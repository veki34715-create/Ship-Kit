import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";

test("creates, completes, filters, persists, and reopens feedback", async ({
  page,
}) => {
  const title = `Try larger moon maps ${randomUUID().slice(0, 8)}`;
  const entry = page.getByRole("article", { name: title });

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Feedback Board", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Add a map to the moon garden" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Move the comet club sign-up sheet" }),
  ).toBeVisible();

  await page.getByLabel("Title").fill("   ");
  await page
    .getByLabel("Description")
    .fill("Use a larger map in the fictional garden.");
  await page.getByRole("button", { name: "Add feedback" }).click();
  await expect(
    page.getByRole("form", { name: "New feedback" }).getByRole("alert"),
  ).toHaveText("Enter a title.");
  await expect(page.getByLabel("Description")).toHaveValue(
    "Use a larger map in the fictional garden.",
  );
  await page.getByLabel("Title").fill(title);
  await page.getByRole("button", { name: "Add feedback" }).click();
  await expect(entry.getByText("Open", { exact: true })).toBeVisible();

  await entry.getByRole("button", { name: "Mark done" }).click();
  await expect(entry.getByText("Done", { exact: true })).toBeVisible();

  const filters = page.getByRole("navigation", { name: "Filter feedback" });
  await filters.getByRole("link", { name: "Open", exact: true }).click();
  await expect(entry).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Label the telescope shelves" }),
  ).toBeVisible();

  await filters.getByRole("link", { name: "Done", exact: true }).click();
  await expect(entry).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Label the telescope shelves" }),
  ).toHaveCount(0);
  await page.reload();
  await expect(entry.getByText("Done", { exact: true })).toBeVisible();

  await entry.getByRole("button", { name: "Reopen" }).click();
  await expect(entry).toHaveCount(0);
  await filters.getByRole("link", { name: "All", exact: true }).click();
  await expect(entry.getByText("Open", { exact: true })).toBeVisible();
});
