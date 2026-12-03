import { NavLink } from 'react-router-dom';
import styles from './MainNavigation.module.css'
function MainNavigation() {

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <ul className={styles.list}>
          <li>
            <NavLink to="/" end className={styles.link}>
              Home
            </NavLink>
          </li>
          <li>
            {/* removed 'end' so that 'Browse' link stays highlighted when navigating to book details*/}
            <NavLink to="/browse_books" className={styles.link}>
              Browse
            </NavLink>
          </li>
          <li>
            <NavLink to="/requested_books" className={styles.link}>
              Requested
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile" className={styles.link}>
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink to="/authentication?mode=login" end className={styles.link}>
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