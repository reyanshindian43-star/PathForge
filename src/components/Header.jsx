import { Compass, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            <Compass size={20} />
          </span>
          <span>PathForge</span>
        </Link>
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={closeMenu}>
            Explore careers
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <a
            href="https://github.com/kamranahmedse/developer-roadmap"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            {" "}
            Community roadmap
          </a>
        </nav>
      </div>
    </header>
  );
}
