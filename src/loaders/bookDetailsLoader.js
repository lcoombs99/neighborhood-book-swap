import { API_URL } from '../utils/constants.js';

export async function bookDetailsLoader({ params }) {
  const response = await fetch(
    `${API_URL}/books/${params.bookId}.json`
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

  return {
    id: params.bookId,
    ...data
  };
}