import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function requestedBookDetailsAction({ request, params }) {
  const formData = await request.formData();
  const intent = formData.get('intent');

  await auth.authStateReady();

  const user = auth.currentUser;

  if (!user) {
    return redirect('/authentication?mode=login');
  }

  const token = await user.getIdToken();

  if (intent === 'delete') {
    try {
      const url = `${API_URL}/requests/${params.bookId}.json?auth=${encodeURIComponent(token)}`;

      const response = await fetch(url, {
        method: 'DELETE'
      });

      if (!response.ok) {
        return { message: 'Unable to delete this request. Please try again.' };
      }

      return redirect('/requested_books');

    } catch (error) {
      console.error('Delete request error:', error);
      return { message: 'Something went wrong while deleting this request.' };
    }
  }

  return { message: 'Invalid action.' };
}