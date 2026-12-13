# Add an Open count

Start from the [README quickstart](../README.md#run-the-demo). Run the board once and try the filters so you know what the app does today. In your clone, create a branch with `git switch -c practice/open-count`. Open the repository in a coding agent of your choice and paste this prompt.

> Read AGENTS.md, app/page.tsx, lib/db.ts, and tests/feedback.spec.ts. Add a visible count labeled “Open feedback” near the Feedback heading. The count represents all Open feedback, including while I am viewing the Done filter. It should update after adding an entry, marking it done, or reopening it. Show zero when none are Open. Preserve entry creation, status changes, and filtering.
>
> Add a test that reads the count before a status change, marks an Open entry Done and checks that the count decreases by one, then reopens it and checks that the count returns to its previous value. Keep the existing smoke coverage. Run npm run verify and the documented browser test. Explain how I can reproduce the result and list any checks you skipped. Stop with your local changes and summary.

## Check the result in your browser

1. Start the board with `npm run dev`. Read the count beside the heading. Compare it with the entries shown when you select **Open**.
2. Select **Done**. The count should still report the total from the Open filter.
3. On **All**, add fictional feedback. The count should increase by one. Mark that entry done. The count should decrease by one.
4. Select **Done** and reopen the same entry. The count should increase by one. Reload and verify it stays the same.
5. If you have only disposable feedback, mark all Open entries done. Confirm the count reads zero, then restore the statuses you changed.

## Review and ship

1. Stop the dev server. Run `git status --short` and `git diff` and read each changed file. Open any new test files listed by Git. Check that the diff addresses the prompt and the test checks both status transitions.
2. Follow [Verify a change](../README.md#verify-a-change). A passing test run exits successfully and lists the passing tests. Check the names to see that your new assertion was actually exercised.
3. If a browser check fails, write down the filter, the starting count, the action you took, and the count you saw. If an automated check fails, copy the failing test name and relevant output, leaving out credentials or personal data. Give that evidence to the agent, ask it to reproduce and fix the behavior, then rerun the same checks and review the new diff.
4. When you trust the change, commit it, push the branch to your own remote, and open a PR. Include manual steps and exact check results. Wait for the PR’s **Checks** tab to finish. Review and merge only after the manual checks and CI pass.
