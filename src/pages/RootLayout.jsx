import { Outlet, useNavigation } from 'react-router-dom';
import MainNavigation from '../components/MainNavigation';

function RootLayout() {

  const navigation = useNavigation();

  return (
    <>
      <MainNavigation />
      <main>
        <Outlet />
        {navigation.state === 'loading' && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Loading books...</p>
          </div>
        )}
      </main>
    </>
  );
}

export default RootLayout;