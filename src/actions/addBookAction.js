// ADD BOOK ACTION
import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function addBookAction({ request, params }) {
  const formData = await request.formData();
  await auth.authStateReady();
  const user = auth.currentUser;

  if (!user) {
    return redirect('/authentication?mode=login');
  }

  const token = await user.getIdToken();

  // prepare book data for POST
  const bookData = {
    title: formData.get('title')?.trim(),
    author: formData.get('author')?.trim(),
    genre: formData.get('genre'),
    description: formData.get('description')?.trim() || '',
    coverImageURL: formData.get('coverImageURL')?.trim() || '',
    condition: formData.get('condition'),
    status: 'Available',
    addedBy: user.uid
  }

  if (!bookData.title || !bookData.author || !bookData.genre || !bookData.condition) {
    return { message: 'Please complete the required book information.' };
  }

  try {

    const url = `${API_URL}/books.json?auth=${encodeURIComponent(token)}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookData)
    });

    if (!response.ok) {
      return { message: 'Unable to add your book. Please try again.' };
    }
    const type = formData.get('type')?.trim() || '';

    if (type === 'requested') {
      const deleteUrl = `${API_URL}/requests/${params.bookId}.json?auth=${encodeURIComponent(token)}`;

      const deleteResponse = await fetch(deleteUrl, {
        method: 'DELETE'
      })

      if (!deleteResponse.ok) {
        throw new Response('Unable to delete book.', {
          status: deleteResponse.status
        });
      }
      return redirect('/requested_books');

    }

    // Return to Browse Books after successful submission
    return redirect('/browse_books');

  } catch (error) {
    console.log(error);
    return { message: 'Something went wrong while adding your book.' };
  }
}
