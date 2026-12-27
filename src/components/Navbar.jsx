import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Bell, User, ChevronDown, X } from 'lucide-react';

import './Navbar.css';

function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();

    const query = searchText.trim();

    if (query) {
      navigate(`/explore?search=${encodeURIComponent(query)}`);
      setIsSearchOpen(false);
    }
  }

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

        {isSearchOpen && (
          <form className="navbar-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search books or authors..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              autoFocus
            />

            <button type="submit" className="nav-icon" aria-label="Submit search">
              <Search size={19} />
            </button>
          </form>
        )}

        <button
          className="nav-icon"
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          aria-label={isSearchOpen ? 'Close search' : 'Open search'}
        >
          {isSearchOpen ? <X size={21} /> : <Search size={21} />}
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