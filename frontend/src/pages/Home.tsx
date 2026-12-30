import { Link } from "react-router-dom";

// A sample day, shown so visitors can see what the planner does.
const day = [
  { time: "07:00", title: "Gym", note: "Leg day", done: true },
  { time: "10:00", title: "Database class", note: "Bring lab sheet", done: true },
  { time: "14:00", title: "Java assignment", note: "Due tonight", now: true },
  { time: "19:00", title: "Revise networking", note: "Unit 3" },
];

export default function Home() {
  return (
    <main className="ruled min-h-[calc(100vh-5.5rem)]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div>
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-sky-900 sm:text-6xl">
            Plan your day.
            <br />
            <span className="highlight">Finish what matters.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-700">
            Keep classes, assignments and gym time in one calendar, then focus with a timer
            and check your progress each month.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link to="/signup" className="rounded-full bg-sky-600 px-7 py-3.5 text-sm font-bold text-white hover:bg-sky-700">
              Create a free account
            </Link>
            <Link to="/tour" className="text-sm font-bold text-sky-700 underline underline-offset-4">
              See how it works
            </Link>
          </div>
        </div>

        <section aria-label="Sample day plan"
          className="rounded-3xl border-2 border-sky-900 bg-white p-6 shadow-[10px_10px_0_var(--color-sky-900)]">
          <h2 className="text-2xl font-bold text-sky-900">Wednesday</h2>
          <ul className="mt-4 divide-y divide-sky-200">
            {day.map((item) => (
              <li key={item.time} className="flex items-center gap-4 py-4">
                <span className="w-12 text-sm font-semibold tabular-nums text-slate-500">{item.time}</span>
                <span aria-hidden
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 text-xs font-bold ${
                    item.done ? "border-emerald-700 bg-emerald-700 text-white" : "border-sky-600"
                  }`}>
                  {item.done ? "✓" : ""}
                </span>
                <span className="min-w-0">
                  <span className={`block font-bold ${item.done ? "text-slate-400 line-through" : "text-sky-900"}`}>
                    <span className={item.now ? "highlight" : ""}>{item.title}</span>
                  </span>
                  <span className="block text-sm text-slate-500">{item.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
