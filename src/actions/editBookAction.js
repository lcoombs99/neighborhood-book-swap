import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function editBookAction({ request, params }) {
  const formData = await request.formData();

  await auth.authStateReady();

  const user = auth.currentUser;

  if (!user) {
    return redirect('/authentication?mode=login');
  }
    
  const token = await user.getIdToken();

  const updatedBook = {
    title: formData.get('title')?.trim(),
    author: formData.get('author')?.trim(),
    genre: formData.get('genre'),
    description: formData.get('description')?.trim() || '',
    coverImageURL: formData.get('coverImageURL')?.trim() || '',
    condition: formData.get('condition')
    // status handled by app 'borrowing system'
    // added by handled at time of creation
  };

  if (!updatedBook.title || !updatedBook.author || !updatedBook.genre) {
    return {
      message: 'Please complete the required fields.'
    };
  }

  try {
    const url = `${API_URL}/books/${params.bookId}.json?auth=${encodeURIComponent(token)}`;

    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updatedBook)
    });


    if (!response.ok) {
      return { message: 'Unable to update book. Please try again.' };
    }

    // replace: true - so user doesn't return to Edit page when they click 'back' in browser
    return redirect(`/browse_books/${params.bookId}`, {
      replace: true
    });
  } catch (error) {
    console.error('Edit book error:', error);
    return {
      message: 'Something went wrong while update the book'
    };
  }

}