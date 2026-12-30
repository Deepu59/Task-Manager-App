import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../features/auth/context";
import logo from "../../assets/images/logo-mark.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/tour", label: "How it works" },
  { to: "/contact", label: "Contact" },
];

const navLink = ({ isActive }: { isActive: boolean }) =>
  `block rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    isActive ? "bg-sky-100 text-sky-600" : "text-sky-900 hover:bg-sky-50 hover:text-sky-600"
  }`;

export default function SiteNavbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 px-3 py-3 sm:px-4">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full bg-white pl-5 pr-3 shadow-[0_8px_28px_rgb(21_29_75/0.12)]">
        <Link to="/" onClick={close} className="flex items-center gap-2.5">
          <img src={logo} alt="" className="h-10 w-10" />
          <span className="whitespace-nowrap font-display text-lg font-extrabold text-sky-900">
            Task Scheduler
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navLink}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? null : (
            <Link to="/login" className="hidden px-3 py-2 text-sm font-semibold text-sky-900 hover:underline md:block">
              Log in
            </Link>
          )}
          <Link
            to={user ? "/dashboard" : "/signup"}
            onClick={close}
            className="hidden whitespace-nowrap rounded-full bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700 sm:block"
          >
            {user ? "Open dashboard" : "Sign up"}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-full bg-sky-100 px-4 py-1.5 text-sm font-bold text-sky-900 md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl bg-white p-3 shadow-[0_8px_28px_rgb(21_29_75/0.12)] md:hidden">
          {[
            ...links,
            ...(user
              ? [{ to: "/dashboard", label: "Dashboard" }]
              : [{ to: "/login", label: "Log in" }, { to: "/signup", label: "Sign up" }]),
          ].map((l) => (
            <NavLink key={l.to} to={l.to} onClick={close} className={navLink}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
