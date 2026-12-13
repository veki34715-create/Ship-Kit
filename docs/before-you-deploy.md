# Before you deploy

Feedback Board is a local teaching app. Use fictional entries and keep its development server on your own computer.

## What this template verifies

- Server validation rejects missing or oversized feedback and only accepts known statuses.
- An isolated browser test checks the production build with fictional data. It covers creation, status changes, filtering, and persistence through reload.
- The verification command checks lint, types, unit tests, and build output. These checks cover the exercise and the demo workflow.

## What a public app still needs

- **Write access.** Authenticate people and authorize who can create and update records on the server. Decide whether reads should be public. Add rate limits and abuse controls if strangers can submit feedback.
- **Production storage.** Choose storage that survives deploys and handles your write load. If the host uses ephemeral disks or multiple instances, plan a shared durable data store and test migrations before moving real data.
- **Secrets.** Use the host’s secret manager, limit each credential’s permissions, and keep credentials out of Git, logs, screenshots, and browser code. Plan how to rotate them.
- **Backups and recovery.** Choose how often to take backups and how long to keep them. Test restoring a backup before relying on one.
- **Public operations.** Plan dependency updates, error monitoring, and rules for retaining and removing user data. Review and test access controls separately before any real users arrive.
