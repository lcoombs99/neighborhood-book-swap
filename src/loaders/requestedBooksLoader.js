import { API_URL } from '../utils/constants.js';
import { redirect } from 'react-router-dom';
import { auth } from '../firebase.js';

export async function requestedBooksLoader() {
  await auth.authStateReady();

  const user = auth.currentUser;

  if (!user) {
    return redirect('/authentication?mode=login');
  }

  const token = await user.getIdToken();

  const response = await fetch(`${API_URL}/requests.json?auth=${encodeURIComponent(token)}`);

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