import weekImg from "../assets/images/week.svg";
import checklistImg from "../assets/images/checklist.svg";
import focusImg from "../assets/images/focus.svg";
import reminderImg from "../assets/images/reminder.svg";

// Only describes features the app has; reminders are marked as planned.
const features = [
  { title: "Calendar", image: weekImg, alt: "Weekly timetable",
    body: "Pick any date to see its tasks. A dot marks the days that already have something planned." },
  { title: "Tasks", image: checklistImg, alt: "Checklist with two items done",
    body: "Add a title, notes, time, category and priority. Search, filter, edit and tick tasks off." },
  { title: "Timer and summary", image: focusImg, alt: "Countdown timer",
    body: "Run a countdown while you work, then see totals for the month by category and priority." },
  { title: "Reminders (coming soon)", image: reminderImg, alt: "Notification bell",
    body: "Alerts before a class or deadline are planned but not built yet." },
];

export default function Tour() {
  return (
    <div className="min-h-screen bg-white">
      <header className="ruled">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h1 className="text-5xl font-extrabold text-sky-900">How it works</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-700">
            Plan your tasks by date, work through them and look back at your month.
          </p>
        </div>
      </header>
      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-x-10 gap-y-14 px-4 py-16 md:grid-cols-2">
        {features.map((f) => (
          <article key={f.title}>
            <img src={f.image} alt={f.alt} className="w-full" />
            <h2 className="mt-5 text-2xl font-bold text-sky-900">{f.title}</h2>
            <p className="mt-2 leading-7 text-slate-600">{f.body}</p>
          </article>
        ))}
      </main>
    </div>
  );
}
