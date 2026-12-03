import { API_URL } from '../utils/constants.js';

export async function requestedBooksLoader() {
  const response = await fetch(`${API_URL}/requests.json`);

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