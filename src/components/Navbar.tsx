import { NavLink } from 'react-router-dom';
import "../index.css"
const linkBase =
  'px-4 py-2 rounded-xl text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-white/50';

export default function Navbar() {
  return (
    <header className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
      <div className="rounded-2xl bg-white/60 backdrop-blur border border-white/30 shadow-soft px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-yellow-200 to-yellow-400 border border-white/40 shadow" aria-hidden="true" />
          <div className="leading-tight">
            <div className="text-base font-extrabold">SpongeBiz</div>
            <div className="text-xs text-slate-600">Web + Automation Studio</div>
          </div>
        </div>

        <nav className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-white/60'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-white/60'}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-white/60'}`
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
