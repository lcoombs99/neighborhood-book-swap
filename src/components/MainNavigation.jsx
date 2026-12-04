import { NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import useAuth from '../hooks/useAuth';
import styles from './MainNavigation.module.css'

function MainNavigation() {

  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  
  async function handleLogout() {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Logout error', error)
    }
  }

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

          {
            !isLoading && (
              <>
              {user ? (
                <>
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
                  <NavLink to="/browse_books/add" className={styles.link}>
                    Add a Book
                  </NavLink>
                </li>

                <li>
                  <button type="button" className={styles.link} onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : ( 
              <li>
                <NavLink to="/authentication?mode=login" end className={styles.link}>
                  Login
                </NavLink>
              </li>
            )}
          </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default MainNavigation;