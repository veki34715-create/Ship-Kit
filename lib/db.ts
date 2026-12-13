import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { Filter, Status } from "./validation.ts";

type Feedback = {
  id: number;
  title: string;
  description: string;
  status: Status;
};

function getDatabasePath() {
  return (
    process.env.BOARD_TEST_DB_PATH ??
    join(process.cwd(), "data", "feedback.sqlite")
  );
}

const examples: Omit<Feedback, "id">[] = [
  {
    title: "Add a map to the moon garden",
    description:
      "The Lunar Library volunteers keep taking the long way around the greenhouse.",
    status: "Open",
  },
  {
    title: "Label the telescope shelves",
    description:
      "Give the Stardust Club a home for each lens after the Friday skywatch.",
    status: "Open",
  },
  {
    title: "Move the comet club sign-up sheet",
    description: "The sheet now lives by the imaginary observatory entrance.",
    status: "Done",
  },
];

export function setupDatabase() {
  const databasePath = getDatabasePath();
  mkdirSync(dirname(databasePath), { recursive: true });
  const db = new DatabaseSync(databasePath, { timeout: 5000 });

  try {
    db.exec("BEGIN IMMEDIATE");
    const version = db.prepare("PRAGMA user_version").get()?.user_version;

    if (version === 0) {
      db.exec(`
        CREATE TABLE feedback (
          id INTEGER PRIMARY KEY,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'Done'))
        )
      `);
      const insert = db.prepare(
        "INSERT INTO feedback (title, description, status) VALUES (?, ?, ?)",
      );
      for (const example of examples) {
        insert.run(example.title, example.description, example.status);
      }
      db.exec("PRAGMA user_version = 1");
    }

    db.exec("COMMIT");
  } finally {
    db.close();
  }
}

function openDatabase() {
  const databasePath = getDatabasePath();
  if (!existsSync(/* turbopackIgnore: true */ databasePath)) {
    throw new Error(
      "Feedback Board database is missing. Run npm run db:setup.",
    );
  }

  return new DatabaseSync(databasePath, { timeout: 5000 });
}

export function listFeedback(filter: Filter): Feedback[] {
  const db = openDatabase();

  try {
    const columns = "id, title, description, status";
    if (filter === "All") {
      return db
        .prepare(`SELECT ${columns} FROM feedback ORDER BY id DESC`)
        .all() as Feedback[];
    }

    return db
      .prepare(
        `SELECT ${columns} FROM feedback WHERE status = ? ORDER BY id DESC`,
      )
      .all(filter) as Feedback[];
  } finally {
    db.close();
  }
}

export function addFeedback(title: string, description: string) {
  const db = openDatabase();

  try {
    db.prepare("INSERT INTO feedback (title, description) VALUES (?, ?)").run(
      title,
      description,
    );
  } finally {
    db.close();
  }
}

export function updateStatus(id: number, status: Status) {
  const db = openDatabase();

  try {
    db.prepare("UPDATE feedback SET status = ? WHERE id = ?").run(status, id);
  } finally {
    db.close();
  }
}
