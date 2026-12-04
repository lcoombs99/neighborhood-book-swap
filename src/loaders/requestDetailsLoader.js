import { API_URL } from '../utils/constants.js';
import { redirect } from 'react-router-dom';
import { auth } from '../firebase.js';

export async function requestDetailsLoader({ params }) {
  await auth.authStateReady();

  const user = auth.currentUser;

  if (!user) {
    return redirect('/authentication?mode=login');
  }
  const token = await user.getIdToken();

  const response = await fetch(
    `${API_URL}/requests/${params.bookId}.json?auth=${encodeURIComponent(token)}`
  );

  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        title: 'Load Error',
        message: 'Something went wrong while retrieving this book.'
      }),
      { status: 500 }
    );
  }

  const data = await response.json();

  if (!data) {
    throw new Response(
      JSON.stringify({
        title: 'Book not found',
        message: 'This book may have been removed.'
      }),
      { status: 404 }
    );
  }

  return data;
}