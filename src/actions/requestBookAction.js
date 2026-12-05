// REQUEST BOOK ACTION
import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function requestBookAction({ request }) {
  const formData = await request.formData();

  await auth.authStateReady();
  const user = auth.currentUser;

  if(!user) {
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
    requestedBy: user.uid
  };

  if (!bookData.title || !bookData.author || !bookData.genre) {
    return { message: 'Please complete the required book information.' };
  }

  try {

    const url = `${API_URL}/requests.json?auth=${encodeURIComponent(token)}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookData)
    });

    if (!response.ok) {
      return { message: 'Unable to request your book. Please try again.' };
    }

    // Return to Requests Page  after successful submission
    return redirect('/requested_books');

  } catch (error) {
    console.log(error);
    return { message: 'Something went wrong while requesting your book.' };
  }
}
