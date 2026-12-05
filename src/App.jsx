import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import RootLayout from './pages/RootLayout';
import ErrorPage from './pages/ErrorPage';
import HomePage from './pages/HomePage';
import AuthenticationPage from './pages/AuthenticationPage';
import BrowseBooksPage from './pages/BrowseBooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import BookRequestPage from './pages/requestPages/BookRequestPage.jsx';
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
import { requestBookAction } from './actions/requestBookAction.js';
import RequestedBooksPage from './pages/requestPages/RequestedBooksPage.jsx';
import { requestedBooksLoader } from './loaders/requestedBooksLoader.js';
import RequestedBookDetailsPage from './pages/requestPages/RequestedBookDetailsPage.jsx';
import { requestDetailsLoader } from './loaders/requestDetailsLoader.js';
import AddRequestedBookPage from './pages/requestPages/AddRequestedBookPage.jsx';
import { bookDetailsPageLoader } from './loaders/bookDetailsPageLoader.js';
import { requestedBookDetailsAction } from './actions/requestedBookDetailsAction.js';
import { requestDetailsPageLoader } from './loaders/requestDetailsPageLoader.js';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout/>,
    id: 'root',
    errorElement: <ErrorPage/>,
    loader: booksLoader,
    children: [
      { index: true, element: <HomePage /> },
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
        path: 'requested_books',
        children: [
          {
            index: true,
            id: 'requested-books',
            element: (
              <ProtectedRoute>
                <RequestedBooksPage />
              </ProtectedRoute>
            ),
            loader: requestedBooksLoader
          },
          {
            path: 'request',
            element: (
              <ProtectedRoute>
                <BookRequestPage />
              </ProtectedRoute>
            ),
            action: requestBookAction
          },
          {
            path: ':bookId',
            id: 'request-detail',
            loader: requestDetailsLoader,
            children: [
              {
                index: true,
                element: (
                  <ProtectedRoute>
                    <RequestedBookDetailsPage />
                  </ProtectedRoute>
                ),
                loader: requestDetailsPageLoader,
                action: requestedBookDetailsAction
              },
              {
                path: 'add',
                element: (
                  <ProtectedRoute>
                    <AddRequestedBookPage/>
                  </ProtectedRoute>
                  ),
                action: addBookAction
              },
            ]
          }

        ]
      },
      {
        path: 'browse_books',
        children: [
          {
            index: true,
            element: <BrowseBooksPage />
          },
          {
            path: 'request',
            element: (
              <ProtectedRoute>
                <BookRequestPage/>
              </ProtectedRoute>
              ),
              action: requestBookAction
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
                action: bookDetailsAction,
                loader: bookDetailsPageLoader,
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
  return <RouterProvider router={router} />;
}

export default App;
