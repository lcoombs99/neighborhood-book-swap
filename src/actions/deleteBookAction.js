import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function deleteBookAction({ params }) {
  await auth.authStateReady();
  
  const user = auth.currentUser;

  if(!user) {
    return redirect('/authentication?mode=login');
  }

  const token = await user.getIdToken();

  try {
    const url = `${API_URL}/books/${params.bookId}.json?auth=${encodeURIComponent(token)}`;

    const response = await fetch(url, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Response('Unable to delete book.', {
        status: response.status
      });
    }
    
    return redirect('/browse_books');
  } catch (error) {
    console.error('Delete book error:', error);

    if (error instanceof Response) {
      throw error;
    }

    throw new Response('Something went wrong while deleting the book.', {
      status: 500
    });
  }
  
}