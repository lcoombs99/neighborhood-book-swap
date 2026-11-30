import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './App.css';

import RootLayout from './pages/RootLayout';
import ErrorPage from './pages/ErrorPage';
import HomePage from './pages/HomePage';
import AuthenticationPage from './pages/AuthenticationPage';
import BrowseBooksPage, { booksLoader } from './pages/BrowseBooksPage';
import BookDetailsPage, { bookDetailsLoader } from './pages/BookDetailsPage';
import BookRequestPage from './pages/BookRequestPage';
import ProfilePage from './pages/ProfilePage';
import EditBookPage from './pages/EditBookPage';
import AddBookPage from './pages/AddBookPage';

export const API_URL = 'https://neighborhood-book-swap-default-rtdb.firebaseio.com/';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout/>,
    errorElement: <ErrorPage/>,
    children: [
      { index: true, element: <HomePage/> },
      {
        path: 'authentication',
        element: <AuthenticationPage/>
      },
      {
        path: 'profile',
        element: <ProfilePage/>
      },
      {
        path: 'browse_books',
        children: [
          {
            index: true,
            element: <BrowseBooksPage/>,
            loader: booksLoader
          },
          {
            path: 'request',
            element: <BookRequestPage/>
          },
          {
            path: 'add',
            element: <AddBookPage/>
          },
          {
            path: ':bookId',
            id: 'book-detail',

            children: [
              {
                index: true,
                element: <BookDetailsPage/>,
                loader: bookDetailsLoader,
              },
              {
                path: 'edit',
                element: <EditBookPage/>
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
