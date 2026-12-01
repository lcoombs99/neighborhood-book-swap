import { API_URL } from '../App.jsx';
import { redirect } from 'react-router-dom';

export async function deleteBookAction({ params }) {
  // TODO: Replace with actual Authentication Token
  const token = 'token';

  const url = token
    ? `${API_URL}books/${params.bookId}.json?auth=${encodeURIComponent(token)}`
    : `${API_URL}books/${params.bookId}.json`;

  const response = await fetch(url, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Response('Unable to delete book.', {
      status: response.status
    });
  }

  return redirect('/browse_books');
}