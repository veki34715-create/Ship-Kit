import Link from "next/link";
import { connection } from "next/server";
import { listFeedback } from "../lib/db";
import { parseFilter, type Filter } from "../lib/validation";
import { changeStatus } from "./actions";
import { FeedbackForm } from "./feedback-form";

const filters: Filter[] = ["All", "Open", "Done"];

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  await connection();
  const filter = parseFilter((await searchParams).status);
  const items = listFeedback(filter);

  return (
    <>
      <header className="masthead">
        <div className="shell masthead-inner">
          <span className="brand">First Change Workshop</span>
          <span className="local">Local practice app</span>
        </div>
      </header>
      <main className="shell">
        <div className="intro">
          <h1>Feedback Board</h1>
          <p>Collect feedback, track what’s open, and mark changes done.</p>
        </div>
        <div className="board">
          <section aria-labelledby="form-heading" className="panel compose">
            <h2 id="form-heading">New feedback</h2>
            <FeedbackForm />
          </section>
          <section aria-labelledby="list-heading" className="panel queue">
            <div className="queue-heading">
              <h2 id="list-heading">Feedback</h2>
              <nav className="filters" aria-label="Filter feedback">
                {filters.map((name) => (
                  <Link
                    href={name === "All" ? "/" : `/?status=${name}`}
                    aria-current={filter === name ? "page" : undefined}
                    key={name}
                  >
                    {name}
                  </Link>
                ))}
              </nav>
            </div>
            {items.length > 0 ? (
              <ul className="items">
                {items.map((item) => {
                  const nextStatus = item.status === "Open" ? "Done" : "Open";
                  return (
                    <li key={item.id}>
                      <article aria-labelledby={`feedback-${item.id}`}>
                        <div className="item-heading">
                          <h3 id={`feedback-${item.id}`}>{item.title}</h3>
                          <span className="status" data-status={item.status}>
                            {item.status}
                          </span>
                        </div>
                        <p>{item.description}</p>
                        <form action={changeStatus}>
                          <input name="id" value={item.id} type="hidden" />
                          <input
                            name="status"
                            value={nextStatus}
                            type="hidden"
                          />
                          <button className="status-action" type="submit">
                            {nextStatus === "Open" ? "Reopen" : "Mark done"}
                          </button>
                        </form>
                      </article>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="empty">
                {filter === "All"
                  ? "No feedback yet. Add the first entry."
                  : `No ${filter.toLowerCase()} feedback. Try another filter.`}
              </p>
            )}
          </section>
        </div>
        <footer>
          Use fictional feedback. Entries are stored on this computer.
        </footer>
      </main>
    </>
  );
}
