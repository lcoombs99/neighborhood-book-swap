import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import RootLayout from './pages/RootLayout';
import ErrorPage from './pages/ErrorPage';
import HomePage from './pages/HomePage';
import AuthenticationPage from './pages/AuthenticationPage';
import BrowseBooksPage from './pages/BrowseBooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import BookRequestPage from './pages/BookRequestPage';
import ProfilePage from './pages/ProfilePage';
import EditBookPage from './pages/EditBookPage';
import AddBookPage from './pages/AddBookPage';
import { userProfileLoader } from './loaders/userProfileLoader.js';
import { addBookAction } from './actions/addBookAction.js';
import { bookDetailsLoader } from './loaders/bookDetailsLoader.js';
import { editBookAction } from './actions/editBookAction.js';
import { booksLoader } from './loaders/booksLoader.js';
import { bookDetailsAction } from './actions/bookDetailsAction.js';
import { authenticationAction } from './actions/authenticationAction.js';
import ProtectedRoute from './components/ProtectedRoute.jsx';
const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    element: <RootLayout/>,
    errorElement: <ErrorPage/>,
    loader: booksLoader,
    children: [
      { index: true, element: <HomePage/> },
      {
        path: 'authentication',
        element: <AuthenticationPage/>,
        action: authenticationAction
      },
      {
        path: 'profile',
        element: (
          <ProtectedRoute>
            <ProfilePage/>
          </ProtectedRoute>
        ),
        loader: userProfileLoader
      },
      {
        path: 'browse_books',
        children: [
          {
            index: true,
            element: <BrowseBooksPage/>
          },
          {
            path: 'request',
            element: (
              <ProtectedRoute>
                <BookRequestPage/>
              </ProtectedRoute>
              )
          },
          {
            path: 'add',
            element: (
              <ProtectedRoute>
                <AddBookPage/>
              </ProtectedRoute>
            ),
            action: addBookAction
          },
          {
            path: ':bookId',
            id: 'book-detail',
            loader: bookDetailsLoader,
            children: [
              {
                index: true,
                element: <BookDetailsPage/>,
                action: bookDetailsAction
              },
              {
                path: 'edit',
                element: (
                  <ProtectedRoute>
                    <EditBookPage/>
                  </ProtectedRoute>
                ),
                action: editBookAction
              }
            ] //end of Book-detail children
          }
        ] //end of browse_books children
      }
    ]//end of RootLayout children
  }
]);

function App() {
  return <RouterProvider router={router}/>;
}

export default App;
