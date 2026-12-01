import { NavLink } from 'react-router-dom';

function MainNavigation() {
  return (
    <header>
      <nav>
        <ul>
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            {/* removed 'end' so that 'Browse' link stays highlighted when navigating to book details*/}
            <NavLink to="/browse_books">
              Browse
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile">
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink to="/authentication?mode=login" end>
              Login
            </NavLink>
          </li>
          {/* logout button TODO */}
        </ul>
      </nav>
    </header>
  );
}

export default MainNavigation;