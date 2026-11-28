import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="logo">HotelHub</NavLink>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? "✕" : "☰"}
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/hotels" end onClick={() => setOpen(false)}>Hotels</NavLink>
          <NavLink to="/hotels/add" onClick={() => setOpen(false)}>Add Hotel</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
