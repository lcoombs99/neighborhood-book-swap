// REQUEST BOOK ACTION
import { redirect } from 'react-router-dom';
import { API_URL, REMOVE_THIS_USER } from '../utils/constants.js';

export async function requestBookAction({ request }) {
  const formData = await request.formData();

  //  TODO: Needs Authentication

  // prepare book data for POST
  const bookData = {
    title: formData.get('title')?.trim(),
    author: formData.get('author')?.trim(),
    genre: formData.get('genre'),
    description: formData.get('description')?.trim() || '',
    coverImageURL: formData.get('coverImageURL')?.trim() || '',
    requestedBy: localStorage.getItem('userId') || REMOVE_THIS_USER // TODO: REPLACE WITH REAL USER INFO
  };

  if (!bookData.title || !bookData.author || !bookData.genre) {
    return { message: 'Please complete the required book information.' };
  }

  try {

    const url = `${API_URL}/requests.json`;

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

    // Return to Browse Books after successful submission
    return redirect('/browse_books');

  } catch (error) {
    console.log(error);
    return { message: 'Something went wrong while requesting your book.' };
  }
}
