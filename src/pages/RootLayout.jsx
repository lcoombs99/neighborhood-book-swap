import { Outlet, useNavigation } from 'react-router-dom';
import MainNavigation from '../components/MainNavigation';
import styles from './RootLayout.module.css';

function RootLayout() {

  const navigation = useNavigation();

  return (
    <>
      <MainNavigation/>
      <main className={styles.main}>
        {navigation.state === 'loading' && <p>Loading...</p>}
        <Outlet/>
      </main>
    </>
  );
}

export default RootLayout;