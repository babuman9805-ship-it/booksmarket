
import { Link, NavLink } from 'react-router-dom';
import { Search, Bell, User, ChevronDown } from 'lucide-react';

import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">

      <Link to="/" className="logo">
        BOOK<span>FLIX</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/library">My Library</NavLink>
      </nav>

      <div className="nav-actions">
        <button className="nav-icon">
          <Search size={21} />
        </button>

        <button className="nav-icon">
          <Bell size={21} />
        </button>

        <Link to="/profile" className="profile-button">
          <div className="avatar">
            <User size={19} />
          </div>
          <ChevronDown size={15} />
        </Link>
      </div>

    </header>
  );
}

export default Navbar;
