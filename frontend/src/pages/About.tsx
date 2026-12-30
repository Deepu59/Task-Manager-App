import { Link } from "react-router-dom";
import problemImg from "../assets/images/problem.svg";
import weekImg from "../assets/images/week.svg";
import focusImg from "../assets/images/focus.svg";

const sections = [
  {
    title: "Deadlines get lost",
    body: "Class times are in one place, assignments in another and plans only in your head. Something gets missed.",
    image: problemImg,
    alt: "Notes scattered across a desk",
  },
  {
    title: "One week, one view",
    body: "Put every class, task and habit on the same calendar. Set a priority so you know what to start first.",
    image: weekImg,
    alt: "A weekly timetable with coloured blocks",
  },
  {
    title: "Then focus on one thing",
    body: "Start the timer, finish the task, tick it off. The monthly summary shows how much you got done.",
    image: focusImg,
    alt: "A focus timer showing 25 minutes",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <header className="ruled">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h1 className="text-5xl font-extrabold text-sky-900">About</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-700">
            A study planner built as a 4th semester college project.
          </p>
        </div>
      </header>

      {sections.map((s, i) => (
        <section key={s.title} className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-4 py-14 md:grid-cols-2">
          <img src={s.image} alt={s.alt} className={`w-full ${i % 2 ? "md:order-2" : ""}`} />
          <div>
            <h2 className="text-3xl font-bold text-sky-900">{s.title}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{s.body}</p>
          </div>
        </section>
      ))}

      <div className="bg-sky-900 px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Ready to plan your week?</h2>
        <Link to="/signup" className="mt-6 inline-block rounded-full bg-marker px-7 py-3.5 text-sm font-bold text-sky-900">
          Create a free account
        </Link>
      </div>
    </div>
  );
}
