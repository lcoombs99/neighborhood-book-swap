import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './App.css';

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
import { deleteBookAction } from './actions/deleteBookAction.js';
import { editBookAction } from './actions/editBookAction.js';

export const API_URL = 'https://neighborhood-book-swap-default-rtdb.firebaseio.com/';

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
        element: <AuthenticationPage/>
      },
      {
        path: 'profile',
        element: <ProfilePage/>,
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
            element: <BookRequestPage/>
          },
          {
            path: 'add',
            element: <AddBookPage/>,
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
                action: deleteBookAction
              },
              {
                path: 'edit',
                element: <EditBookPage/>,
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


// BOOKS LOADER
export async function booksLoader() {
  const response = await fetch(`${API_URL}/books.json`);

  if (!response.ok) {
    throw new Response(
      JSON.stringify({ title: 'Load error', message: 'Unable to load books data' }),
      { status: 500 }
    );
  } else {
    const data = await response.json();

    // convert to array
    const booksArray = Object.entries(data || {}).map(([id, book]) => ({
      id,
      ...book
    }));

    return booksArray;
  }
}