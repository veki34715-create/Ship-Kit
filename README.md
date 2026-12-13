# First Change Workshop

Practice shipping a small change with a coding agent. Start the Feedback Board, ask an agent to make one change, check it in the browser, and read the diff before you merge. This is for people who are getting comfortable reviewing code and running tests.

The demo is a local Next.js app. You can add feedback, mark it Open or Done, and filter by status. It comes with fictional entries and keeps your changes in SQLite. Setup uses npm and requires no API keys, accounts, Docker, or external database.

## Run the demo

Install [Node.js 24.24.0 LTS](https://nodejs.org/dist/v24.24.0/) and Git. Development and CI use exactly Node **24.24.0**, also recorded in `.nvmrc`. SQLite comes with Node through `node:sqlite`. Check that `node --version` prints `v24.24.0`.

```sh
git clone https://github.com/veki34715-create/Ship-Kit.git
cd Ship-Kit
npm ci
npm run db:setup
npm run dev
```

Open [the board](http://127.0.0.1:3000). Add any fictional entry, mark it done, and try the Open and Done filters. Press Ctrl+C in the terminal to stop the server. You can run `npm run db:setup` again safely. It preserves entries and only seeds a new database. Your local entries live in `data/feedback.sqlite`, which Git ignores.

## Make your first change

Follow [Add an Open count](docs/first-change.md) for a copyable prompt, browser checklist, and test instructions. The [four agent prompts](prompts/) cover features, bug fixes, PR reviews, and release preparation. [AGENTS.md](AGENTS.md) gives agents the same working rules.

If GitHub shows **Use this template**, select **Create a new repository**, then clone your new repository and run the same npm commands. Use your new repository’s clone URL and directory in the first two commands.

## Verify a change

Stop the development server before running the production build. Run these commands from the repository root.

```sh
npm run verify
npx playwright install chromium --only-shell
npm run test:browser
```

- `npm run verify` runs ESLint, TypeScript, unit tests, and a production build. The validation tests exercise the same code used by the server.
- Install Chromium once per Playwright version. On a fresh Linux machine that needs browser system libraries, use `npx playwright install --with-deps chromium --only-shell`, as CI does.
- `npm run test:browser` uses that production build and starts it on port 3100. Leave that port free. The test creates and removes its own temporary database.
- CI runs verification and the browser smoke test on pull requests and after changes land on `main`. Open the PR’s **Checks** tab to see what ran.

The runnable page is in `app/`. SQLite and input validation are in `lib/`. The browser test is in `tests/feedback.spec.ts`.

## Before you deploy

The board is designed for local practice with fictional data. Anyone who can reach the app can write feedback. Read the [deployment guide](docs/before-you-deploy.md) before considering a public deployment.

## How this starter fits

[Create Next App](https://nextjs.org/docs/app/api-reference/cli/create-next-app) sets up a configurable Next.js project. The [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) includes accounts, a dashboard, and Stripe payments. [Orion Next Starter](https://github.com/orion-stack/orion-next-starter) provides a preconfigured Next.js and shadcn/ui foundation. First Change Workshop starts with a small working feature and a guided exercise that takes you through a browser check, a test, and a code review.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). The project uses the [MIT license](LICENSE).
